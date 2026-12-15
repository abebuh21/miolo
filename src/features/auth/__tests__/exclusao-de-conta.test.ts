/**
 * @jest-environment node
 */
import { migrarBanco } from '@/db/migrations';
import {
  criarReceita,
  excluirDefinitivamente,
  moverParaLixeira,
  salvarNativaEmMinhas,
} from '@/db/recipes-repository';
import { CATALOGO, paraNovaReceita, semearCatalogo } from '@/db/seed-catalogo';
import { obterCursor, reiniciarSincronizacao } from '@/db/sync-repository';
import { bancoEmMemoria } from '@/db/testing/banco-em-memoria';
import { criarAgendador } from '@/features/sync/agendador';
import {
  pausarSincronizacao,
  retomarSincronizacao,
  sincronizar,
} from '@/features/sync/sincronizar';
import { criarNuvemFalsa } from '@/features/sync/testing/nuvem-falsa';

import type { ArmazenamentoDeSessao, AuthService, SessaoGuardada } from '../auth-service';
import { criarAuthServiceNuvem } from '../auth-service-nuvem';
import { LimiteDeTentativas } from '../login-attempts';
import { cofreFalso } from '../testing/cofre-falso';
import { loginFalso } from '../testing/login-falso';

const EMAIL = 'ana@exemplo.com';
const SENHA = 'senha-segura';
const UID = 'uid-1';
const TITULO = 'Bolo secreto da família';
const SEM_REDE =
  'Para excluir a conta você precisa estar online, para apagar também os dados da nuvem.';
const TENTE_DE_NOVO = 'Não foi possível excluir a conta. Tente de novo.';

let guardada: SessaoGuardada | null;
let db: ReturnType<typeof bancoEmMemoria>;
let firebase: ReturnType<typeof loginFalso>;
let nuvem: ReturnType<typeof criarNuvemFalsa>;
let servico: AuthService;
let usuario: number;
let aoPausar: () => void;
let registros: unknown[][];

const sessao: ArmazenamentoDeSessao = {
  ler: async () => guardada,
  gravar: async (s) => {
    guardada = s;
  },
  limpar: async () => {
    guardada = null;
  },
};

beforeEach(async () => {
  guardada = null;
  aoPausar = () => {};
  registros = [];
  for (const saida of ['warn', 'error', 'debug'] as const) {
    jest.spyOn(console, saida).mockImplementation((...args) => void registros.push(args));
  }
  db = bancoEmMemoria();
  await db.execAsync('PRAGMA foreign_keys = ON;');
  await migrarBanco(db);
  await semearCatalogo(db);
  firebase = loginFalso();
  nuvem = criarNuvemFalsa({ porExclusao: 2 });
  servico = criarAuthServiceNuvem({
    db,
    sessao,
    provedor: firebase.provedor,
    tentativas: new LimiteDeTentativas(cofreFalso()),
    removerArquivo: async () => {},
    nuvem,
    sincronizacao: {
      pausar: (id) => {
        const pausa = pausarSincronizacao(db, id);
        aoPausar();
        return pausa;
      },
      retomar: (id) => retomarSincronizacao(db, id),
      reiniciar: (id) => reiniciarSincronizacao(db, id),
    },
    esperaMaximaMs: 20,
  });
  const cadastro = { nome: 'Ana', email: EMAIL, senha: SENHA, confirmacao: SENHA };
  usuario = (await servico.cadastrar({ ...cadastro, aceitouTermos: true })).id;
  nuvem.uid = UID;
});

afterEach(() => jest.restoreAllMocks());

const receita = (titulo: string) => ({ ...paraNovaReceita(CATALOGO[0]), titulo });
const sinc = () => sincronizar({ db, nuvem, usuarioLocal: usuario });
const linhas = () =>
  db.getAllAsync<{ uuid: string; enviada_em: string | null }>(
    "SELECT uuid, enviada_em FROM recipes WHERE usuario_id = ? AND origem = 'usuario'",
    [usuario],
  );
const uuidsLocais = async () => (await linhas()).map((l) => l.uuid).sort();
const nadaNaNuvem = () => nuvem.documentos(UID).length === 0 && !nuvem.pessoa(UID);

/** Três receitas, uma marca de exclusão e o documento da pessoa na nuvem. */
async function nuvemComDados() {
  for (const titulo of [TITULO, 'Pão', 'Sopa']) await criarReceita(db, usuario, receita(titulo));
  const apagada = await criarReceita(db, usuario, receita('Apagada'));
  const nativa = await db.getFirstAsync<{ id: number }>(
    "SELECT id FROM recipes WHERE origem <> 'usuario' LIMIT 1",
  );
  await salvarNativaEmMinhas(db, usuario, nativa!.id);
  await sinc();
  await moverParaLixeira(db, usuario, apagada.id, new Date());
  await excluirDefinitivamente(db, usuario, apagada.id, new Date());
  await sinc();
}

describe('excluir a conta', () => {
  beforeEach(nuvemComDados);

  it('apaga a nuvem, a conta e o aparelho', async () => {
    expect(nuvem.documentos(UID)).toHaveLength(4);
    expect(nuvem.pessoa(UID)).toBeDefined();

    await servico.excluirConta(SENHA);

    expect(nadaNaNuvem()).toBe(true);
    expect(firebase.conta(EMAIL)).toBeUndefined();
    expect(await uuidsLocais()).toEqual([]);
    expect(await db.getAllAsync('SELECT * FROM usuarios')).toEqual([]);
    expect(guardada).toBeNull();
  });

  it('com a senha errada, não apaga nada e conta a tentativa', async () => {
    const tentar = () => servico.excluirConta('senha-errada');

    for (let i = 0; i < 4; i++) {
      await expect(tentar()).rejects.toMatchObject({ codigo: 'SENHA_INCORRETA' });
    }
    await expect(tentar()).rejects.toMatchObject({ codigo: 'BLOQUEADO' });

    expect(nuvem.documentos(UID)).toHaveLength(4);
    expect(nuvem.exclusoes).toEqual([]);
    expect(firebase.conta(EMAIL)).toBeDefined();
    expect(await uuidsLocais()).toHaveLength(3);
  });

  it.each([
    ['o login', () => firebase.ficarSemRede()],
    ['a nuvem', () => nuvem.falhar('lerParaApagar')],
  ])('sem conexão com %s, não apaga nada em lugar nenhum', async (_, desligar) => {
    desligar();
    const cursor = await obterCursor(db, usuario);

    await expect(servico.excluirConta(SENHA)).rejects.toMatchObject({
      codigo: 'SEM_CONEXAO',
      message: SEM_REDE,
    });

    expect(nuvem.documentos(UID)).toHaveLength(4);
    expect(nuvem.pessoa(UID)).toBeDefined();
    expect(firebase.conta(EMAIL)).toBeDefined();
    expect((await linhas()).every((l) => l.enviada_em !== null)).toBe(true);
    expect(await obterCursor(db, usuario)).toBe(cursor);
    expect(guardada).not.toBeNull();
  });

  it.each([
    ['um lote de receitas', () => nuvem.falhar('apagarLote', 'unavailable', { depois: 1 })],
    ['o documento da pessoa', () => nuvem.falhar('apagarPessoa')],
    ['a conta', () => firebase.falhar('excluir', 'auth/internal-error')],
  ])('se falhar ao apagar %s, o próximo ciclo repõe a nuvem', async (_, quebrar) => {
    quebrar();

    await expect(servico.excluirConta(SENHA)).rejects.toMatchObject({
      codigo: 'FALHA',
      message: TENTE_DE_NOVO,
    });

    expect(firebase.conta(EMAIL)).toBeDefined();
    expect(guardada).not.toBeNull();
    expect(await uuidsLocais()).toHaveLength(3);
    expect((await linhas()).every((l) => l.enviada_em === null)).toBe(true);
    expect(await obterCursor(db, usuario)).toBeNull();

    await sinc();

    expect(nuvem.documentos(UID)).toEqual(expect.arrayContaining(await uuidsLocais()));
    expect(nuvem.pessoa(UID)).toBeDefined();
  });

  it('se o Firebase pedir login recente, pede a senha de novo', async () => {
    firebase.falhar('excluir', 'auth/requires-recent-login');

    await expect(servico.excluirConta(SENHA)).rejects.toMatchObject({
      codigo: 'LOGIN_RECENTE',
      message: 'Confirme sua senha e tente de novo.',
    });
  });

  it('não deixa o ciclo que já rodava gravar depois da exclusão', async () => {
    await criarReceita(db, usuario, receita('Nova'));
    let soltar = () => {};
    let chegou = () => {};
    const gravando = new Promise<void>((resolver) => (chegou = resolver));
    nuvem.antesDeGravar = () =>
      new Promise<void>((resolver) => {
        soltar = resolver;
        chegou();
      });
    const ciclo = sinc();
    await gravando;
    const pausando = new Promise<void>((resolver) => (aoPausar = resolver));

    const exclusao = servico.excluirConta(SENHA);
    await pausando;
    // Com a gravação presa, a exclusão não pode andar.
    for (let i = 0; i < 50; i++) await new Promise((resolver) => setImmediate(resolver));
    expect(nuvem.exclusoes).toEqual([]);
    expect(firebase.conta(EMAIL)).toBeDefined();
    soltar();
    await exclusao;

    expect(await ciclo).toBeNull();
    expect(nadaNaNuvem()).toBe(true);
  });

  it('não começa ciclo durante nem depois da exclusão', async () => {
    const apagarTudo = nuvem.apagarTudo;
    let durante: unknown = 'não rodou';
    nuvem.apagarTudo = async (...args) => {
      await apagarTudo(...args);
      durante = await sinc();
    };

    await servico.excluirConta(SENHA);

    expect(durante).toBeNull();
    expect(await sinc()).toBeNull();
    expect(nadaNaNuvem()).toBe(true);
  });

  it('o log só leva código de erro, sem e-mail, uid ou receita', async () => {
    nuvem.falhar('apagarLote', 'unavailable', { depois: 1 });
    await servico.excluirConta(SENHA).catch(() => {});
    await servico.excluirConta('senha-errada').catch(() => {});
    firebase.ficarSemRede();
    await servico.excluirConta(SENHA).catch(() => {});

    const texto = registros
      .flat()
      .map((r) => (r instanceof Error ? `${r.message} ${r.stack}` : JSON.stringify(r)))
      .join('\n');
    expect(registros.length).toBeGreaterThan(0);
    for (const segredo of [EMAIL, UID, TITULO, SENHA]) expect(texto).not.toContain(segredo);
  });
});

describe('apagar os dados da nuvem', () => {
  it('apaga uma coleção maior que uma página', async () => {
    const grande = criarNuvemFalsa();
    grande.uid = UID;
    for (let i = 0; i < 1000; i++) grande.plantar(UID, `r${i}`, { uuid: `r${i}` });

    await grande.apagarTudo(UID);

    expect(grande.exclusoes).toEqual([400, 400, 200]);
    expect(grande.documentos(UID)).toEqual([]);
  });

  it('repetir não dá erro', async () => {
    await nuvemComDados();

    await nuvem.apagarTudo(UID);
    await expect(nuvem.apagarTudo(UID)).resolves.toBeUndefined();

    expect(nadaNaNuvem()).toBe(true);
  });
});

describe('conta excluída em outro aparelho', () => {
  it('volta ao login sem repetir o erro, e as receitas ficam no aparelho', async () => {
    await nuvemComDados();
    nuvem.uidLogado = jest.fn(async () => {
      throw Object.assign(new Error('x'), { code: 'auth/user-token-expired' });
    });
    let saiu = () => {};
    const encerrada = new Promise<void>((resolver) => (saiu = resolver));
    const agendador = criarAgendador({
      executar: (cancelado) => sincronizar({ db, nuvem, usuarioLocal: usuario, cancelado }),
      lerUltima: async () => null,
      aoVoltarAoPrimeiroPlano: () => () => {},
      aoEditar: () => () => {},
      aoMudarEstado: () => {},
      aoEncerrarSessao: () => void servico.sair().then(saiu),
    });

    agendador.iniciar();
    await encerrada;

    expect(guardada).toBeNull();
    expect(await uuidsLocais()).toHaveLength(3);
    expect(nuvem.uidLogado).toHaveBeenCalledTimes(1);
  });
});
