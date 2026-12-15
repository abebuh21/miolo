/**
 * @jest-environment node
 */
import type { SQLiteDatabase } from 'expo-sqlite';

import { obterDataDasSalvas } from '@/db/data-das-salvas';
import { migrarBanco } from '@/db/migrations';
import {
  atualizarReceita,
  criarReceita,
  excluirDefinitivamente,
  listarLixeira,
  listarReceitas,
  moverParaLixeira,
  obterReceita,
  removerDeMinhas,
  restaurarDaLixeira,
  salvarNativaEmMinhas,
} from '@/db/recipes-repository';
import { CATALOGO, paraNovaReceita, semearCatalogo } from '@/db/seed-catalogo';
import { obterCursor, obterUltimaSincronizacao } from '@/db/sync-repository';
import { bancoEmMemoria } from '@/db/testing/banco-em-memoria';
import { adotarReceitasDoVisitante, criarUsuarioDaNuvem } from '@/db/users-repository';
import { aoMudarReceitas } from '@/features/recipes/recipes-changes';

import { sincronizar } from '../sincronizar';
import { criarNuvemFalsa } from '../testing/nuvem-falsa';

const UID = 'uid-de-teste';
const dia = (n: number) => new Date(Date.UTC(2026, 0, n, 10));
const iso = (n: number) => dia(n).toISOString();

type Aparelho = { db: SQLiteDatabase; usuario: number };
type Nuvem = ReturnType<typeof criarNuvemFalsa>;

let nuvem: Nuvem;
let a: Aparelho;
let b: Aparelho;

async function entrar(db: SQLiteDatabase, firebaseUid: string) {
  const email = `${firebaseUid}@exemplo.com`;
  return (await criarUsuarioDaNuvem(db, { nome: 'Ana', email, firebaseUid })).id;
}

async function aparelho(): Promise<Aparelho> {
  const db = bancoEmMemoria();
  await db.execAsync('PRAGMA foreign_keys = ON;');
  await migrarBanco(db);
  await semearCatalogo(db);
  return { db, usuario: await entrar(db, UID) };
}

beforeEach(async () => {
  nuvem = criarNuvemFalsa();
  nuvem.uid = UID;
  a = await aparelho();
  b = await aparelho();
});

const sinc = ({ db, usuario }: Aparelho, cancelado?: () => boolean) =>
  sincronizar({ db, nuvem, usuarioLocal: usuario, agora: () => dia(20), cancelado });

const receita = (titulo: string) => ({ ...paraNovaReceita(CATALOGO[0]), titulo });
const criar = ({ db, usuario }: Aparelho, titulo = 'Meu pão', n = 1) =>
  criarReceita(db, usuario, receita(titulo), dia(n));
const editar = ({ db, usuario }: Aparelho, id: number, titulo: string, n: number) =>
  atualizarReceita(db, usuario, id, receita(titulo), dia(n));
const minhas = ({ db, usuario }: Aparelho) => listarReceitas(db, usuario, { aba: 'minhas' });
const titulos = async (quem: Aparelho) => (await minhas(quem)).map((r) => r.titulo);
const uuidDe = async ({ db }: Aparelho, id: number) =>
  (await db.getFirstAsync<{ uuid: string }>('SELECT uuid FROM recipes WHERE id = ?', [id]))!.uuid;
const lixeira = ({ db, usuario }: Aparelho) => listarLixeira(db, usuario);

async function apagar({ db, usuario }: Aparelho, id: number) {
  await moverParaLixeira(db, usuario, id, dia(5));
  await excluirDefinitivamente(db, usuario, id, dia(5));
}

/** A receita criada em `a`, já presente nos dois. */
async function nosDois(titulo = 'Meu pão') {
  const { id } = await criar(a, titulo);
  await sinc(a);
  await sinc(b);
  const [copia] = await minhas(b);
  return { idA: id, idB: copia.id, uuid: await uuidDe(a, id) };
}

describe('primeira sincronização', () => {
  it('um aparelho vazio recebe tudo, na ordem certa', async () => {
    await criar(a, 'Primeira', 1);
    await criar(a, 'Segunda', 2);

    expect(await sinc(a)).toMatchObject({ enviadas: 2, baixadas: 0 });
    expect(await sinc(b)).toMatchObject({ baixadas: 2, enviadas: 0 });

    expect(await titulos(b)).toEqual(['Segunda', 'Primeira']);
    const [deA] = await minhas(a);
    const [deB] = await minhas(b);
    const completa = async (quem: Aparelho, id: number) => {
      const { id: _, ingredientes, passos, ...resto } = (await obterReceita(
        quem.db,
        quem.usuario,
        id,
      ))!;
      return {
        ...resto,
        ingredientes: ingredientes.map(({ id: _i, ...i }) => i),
        passos: passos.map(({ id: _p, ...p }) => p),
      };
    };
    expect(await completa(b, deB.id)).toEqual(await completa(a, deA.id));
    expect(await obterUltimaSincronizacao(b.db, b.usuario)).toBe(iso(20));
  });

  it('pagina até o fim', async () => {
    nuvem = criarNuvemFalsa({ tamanhoDaPagina: 2 });
    nuvem.uid = UID;
    for (const n of [1, 2, 3, 4, 5]) await criar(a, `Receita ${n}`, n);
    await sinc(a);

    expect(await sinc(b)).toMatchObject({ baixadas: 5 });
    expect(nuvem.leituras).toBeGreaterThan(3);
  });

  it('avisa as telas uma vez só quando algo mudou', async () => {
    await criar(a, 'Uma');
    await criar(a, 'Outra');
    await sinc(a);
    const ouvinte = jest.fn();
    const deixar = aoMudarReceitas(ouvinte);

    await sinc(b);
    expect(ouvinte).toHaveBeenCalledTimes(1);
    await sinc(b);
    expect(ouvinte).toHaveBeenCalledTimes(1);
    deixar();
  });
});

describe('conflitos', () => {
  it('vale a mais nova, venha de onde vier', async () => {
    const { idA, idB } = await nosDois();
    await editar(a, idA, 'Editada em A, mais nova', 4);
    await editar(b, idB, 'Editada em B', 3);

    await sinc(b);
    await sinc(a);
    await sinc(b);

    expect(await titulos(a)).toEqual(['Editada em A, mais nova']);
    expect(await titulos(b)).toEqual(['Editada em A, mais nova']);
  });

  it('com empate de horário, vale a da nuvem', async () => {
    const { idA, idB } = await nosDois();
    await editar(a, idA, 'Chegou primeiro', 3);
    await editar(b, idB, 'Chegou depois', 3);

    await sinc(a);
    await sinc(b);

    expect(await titulos(b)).toEqual(['Chegou primeiro']);
    expect(nuvem.escritas).toHaveLength(2);
  });

  it('se a nuvem ficou com a versão mais velha, a mais nova volta a subir', async () => {
    const { idA, idB, uuid } = await nosDois();
    await editar(b, idB, 'Nova', 4);
    await editar(a, idA, 'Velha', 3);
    await sinc(b);
    // Como se A tivesse enviado sem ter visto a de B.
    nuvem.plantar(UID, uuid, { ...nuvem.documento(UID, uuid), titulo: 'Velha', atualizadaEm: iso(3) });

    await sinc(b);

    expect(nuvem.documento(UID, uuid)?.titulo).toBe('Nova');
  });
});

describe('exclusão definitiva', () => {
  it('chega ao outro aparelho como marca', async () => {
    const { idA, uuid } = await nosDois();
    await apagar(a, idA);

    expect(await sinc(a)).toMatchObject({ enviadas: 1 });
    expect(nuvem.documento(UID, uuid)).toEqual({ uuid, apagada: true, apagadaEm: iso(5) });
    expect(await sinc(b)).toMatchObject({ apagadas: 1 });

    expect(await minhas(b)).toEqual([]);
    expect(await a.db.getAllAsync('SELECT * FROM exclusoes_pendentes')).toEqual([]);
    expect(await b.db.getAllAsync('SELECT * FROM exclusoes_pendentes')).toEqual([]);
  });

  it('um aparelho desatualizado não a desfaz, mesmo tendo editado depois', async () => {
    const { idA, idB, uuid } = await nosDois();
    await apagar(a, idA);
    await sinc(a);
    await editar(b, idB, 'Editada depois', 9);

    await sinc(b);

    expect(await minhas(b)).toEqual([]);
    expect(nuvem.documento(UID, uuid)?.apagada).toBe(true);
    await sinc(a);
    expect(await minhas(a)).toEqual([]);
  });

  it('não volta no aparelho que apagou enquanto a marca não subiu', async () => {
    const { idA, uuid } = await nosDois();
    await apagar(a, idA);
    nuvem.falhar('gravarLote');
    await expect(sinc(a)).rejects.toMatchObject({ code: 'unavailable' });

    expect(await minhas(a)).toEqual([]);
    await sinc(a);
    expect(nuvem.documento(UID, uuid)?.apagada).toBe(true);
  });

  it('a lixeira e a restauração propagam', async () => {
    const { idA, idB } = await nosDois();
    await moverParaLixeira(a.db, a.usuario, idA, dia(3));
    await sinc(a);
    await sinc(b);
    expect(await lixeira(b)).toHaveLength(1);
    expect(await minhas(b)).toEqual([]);

    await restaurarDaLixeira(b.db, b.usuario, idB, dia(4));
    await sinc(b);
    await sinc(a);

    expect(await lixeira(a)).toEqual([]);
    expect(await titulos(a)).toEqual(['Meu pão']);
  });
});

describe('sem eco', () => {
  it('o que foi baixado não é reenviado, e ciclos sem mudança não escrevem', async () => {
    await salvarNativaEmMinhas(a.db, a.usuario, (await catalogo(a))[0].id, dia(1), dia(1));
    await nosDois();
    const escritas = nuvem.escritas.length;

    for (const quem of [b, a, b, a]) {
      expect(await sinc(quem)).toEqual({
        baixadas: 0,
        enviadas: 0,
        apagadas: 0,
        ignoradas: 0,
        foraDoLimite: 0,
      });
    }
    expect(nuvem.escritas).toHaveLength(escritas);
  });
});

describe('falhas', () => {
  it('lote que cai no meio não marca nada como enviado, e o próximo ciclo conclui', async () => {
    await criar(a, 'Uma');
    await criar(a, 'Outra');
    nuvem.cairNoMeioDoLote = true;

    await expect(sinc(a)).rejects.toMatchObject({ code: 'unavailable' });
    expect(nuvem.documentos(UID)).toEqual([]);
    expect(await minhas(a)).toHaveLength(2);
    expect(await obterUltimaSincronizacao(a.db, a.usuario)).toBeNull();

    expect(await sinc(a)).toMatchObject({ enviadas: 2 });
  });

  it('duas chamadas ao mesmo tempo rodam uma de cada vez', async () => {
    await criar(a);

    const resumos = await Promise.all([sinc(a), sinc(a)]);

    expect(resumos.map((r) => r?.enviadas)).toEqual([1, 0]);
    expect(nuvem.escritas).toHaveLength(1);
  });

  it('edição durante o envio continua suja', async () => {
    const { id } = await criar(a, 'Antes');
    nuvem.antesDeGravar = async () => {
      nuvem.antesDeGravar = undefined;
      await editar(a, id, 'Durante', 2);
    };

    await sinc(a);
    expect(nuvem.documento(UID, await uuidDe(a, id))?.titulo).toBe('Antes');
    expect(await sinc(a)).toMatchObject({ enviadas: 1 });
    expect(nuvem.documento(UID, await uuidDe(a, id))?.titulo).toBe('Durante');
  });

  it('download que cai no meio não avança o cursor', async () => {
    nuvem = criarNuvemFalsa({ tamanhoDaPagina: 2 });
    nuvem.uid = UID;
    for (const n of [1, 2, 3]) {
      await criar(a, `Receita ${n}`, n);
      await sinc(a);
    }
    nuvem.falhar('lerReceitas', 'unavailable', { depois: 1 });

    await expect(sinc(b)).rejects.toMatchObject({ code: 'unavailable' });
    const cursor = await obterCursor(b.db, b.usuario);
    expect(await minhas(b)).toHaveLength(2);

    expect(await sinc(b)).toMatchObject({ baixadas: 1 });
    expect((await obterCursor(b.db, b.usuario))! > cursor!).toBe(true);
  });

  it('permission-denied interrompe sem repetir', async () => {
    await criar(a);
    nuvem.falhar('lerReceitas', 'permission-denied', { vezes: 5 });

    await expect(sinc(a)).rejects.toMatchObject({ code: 'permission-denied' });

    expect(nuvem.escritas).toEqual([]);
    expect(await obterCursor(a.db, a.usuario)).toBeNull();
  });

  it('cancelar interrompe antes de enviar', async () => {
    await criar(a);

    expect(await sinc(a, () => true)).toBeNull();

    expect(nuvem.escritas).toEqual([]);
  });
});

describe('o que não passa', () => {
  const ID_RUIM = '33333333-3333-4333-8333-333333333333';

  it('documento inválido é contado e não trava os outros', async () => {
    await criar(a, 'Boa');
    await sinc(a);
    nuvem.plantar(UID, ID_RUIM, { uuid: ID_RUIM, titulo: 'Segredo' });
    nuvem.plantarPessoa(UID, { salvas: 'errado' });
    const aviso = jest.spyOn(console, 'warn').mockImplementation(() => {});

    expect(await sinc(b)).toMatchObject({ baixadas: 1, ignoradas: 2 });

    const registrado = JSON.stringify(aviso.mock.calls);
    for (const proibido of ['Segredo', 'Boa', UID, ID_RUIM, '@exemplo']) {
      expect(registrado).not.toContain(proibido);
    }
    expect(registrado).toContain('chaves.1');
    aviso.mockRestore();
  });

  it('receita acima do limite não sobe; encurtada, sobe', async () => {
    const { id } = await criar(a);
    await a.db.runAsync('UPDATE recipes SET titulo = ? WHERE id = ?', ['a'.repeat(61), id]);
    await criar(a, 'Cabe');

    expect(await sinc(a)).toMatchObject({ enviadas: 1, foraDoLimite: 1 });
    await editar(a, id, 'Curto', 2);
    expect(await sinc(a)).toMatchObject({ enviadas: 1, foraDoLimite: 0 });
  });
});

const catalogo = ({ db, usuario }: Aparelho) => listarReceitas(db, usuario, { aba: 'catalogo' });
const salvar = async (quem: Aparelho, indice: number, n: number) =>
  salvarNativaEmMinhas(quem.db, quem.usuario, (await catalogo(quem))[indice].id, dia(n), dia(n));
const tirar = async (quem: Aparelho, indice: number, n: number) =>
  removerDeMinhas(quem.db, quem.usuario, (await catalogo(quem))[indice].id, dia(n));
const nomes = async (quem: Aparelho) => (await titulos(quem)).sort();
const titulosDoCatalogo = async (...indices: number[]) => {
  const todas = await catalogo(a);
  return indices.map((i) => todas[i].titulo).sort();
};

describe('salvas do catálogo', () => {
  it('vão para o outro aparelho, e a lista mais nova vence', async () => {
    await salvar(a, 0, 1);
    await sinc(a);
    await sinc(b);
    expect(await nomes(b)).toEqual(await titulosDoCatalogo(0));

    await salvar(a, 1, 2);
    await salvar(b, 2, 3);
    await sinc(b);
    await sinc(a);

    expect(await nomes(a)).toEqual(await titulosDoCatalogo(0, 2));
    expect(await obterDataDasSalvas(a.db, a.usuario)).toBe(iso(3));
  });

  it('com empate, vale a da nuvem', async () => {
    await salvar(a, 0, 2);
    await salvar(b, 1, 2);

    await sinc(a);
    await sinc(b);

    expect(await nomes(b)).toEqual(await titulosDoCatalogo(0));
  });

  it('a lista vazia sobe e propaga', async () => {
    await salvar(a, 0, 1);
    await sinc(a);
    await sinc(b);

    await tirar(a, 0, 2);
    await sinc(a);
    await sinc(b);

    expect(nuvem.pessoa(UID)).toEqual({ salvas: [], atualizadoEm: iso(2) });
    expect(await minhas(b)).toEqual([]);
  });

  it('slug que o app não conhece é devolvido no envio', async () => {
    nuvem.plantarPessoa(UID, { salvas: ['receita-do-futuro'], atualizadoEm: iso(1) });
    await sinc(a);

    await salvar(a, 0, 2);
    await sinc(a);

    expect(nuvem.pessoa(UID)?.salvas).toEqual([CATALOGO_SLUG(), 'receita-do-futuro']);
  });
});

const CATALOGO_SLUG = () =>
  [...CATALOGO].sort((x, y) => x.titulo.localeCompare(y.titulo, 'pt-BR'))[0].slug;

describe('quem sincroniza', () => {
  it('as receitas levadas do modo sem conta sobem', async () => {
    await criarReceita(a.db, 0, receita('Sem conta'), dia(1));
    expect(await sinc(a)).toMatchObject({ enviadas: 0 });

    await adotarReceitasDoVisitante(a.db, a.usuario, dia(2));

    expect(await sinc(a)).toMatchObject({ enviadas: 1 });
  });

  it('o visitante nunca, e uma conta que não é a logada também não', async () => {
    await criarReceita(a.db, 0, receita('Sem conta'), dia(1));

    expect(await sinc({ db: a.db, usuario: 0 })).toBeNull();
    nuvem.uid = 'outro';
    expect(await sinc(a)).toBeNull();
    nuvem.uid = null;
    expect(await sinc(a)).toBeNull();
    expect(nuvem.leituras).toBe(0);
  });

  it('duas contas no mesmo aparelho não se misturam', async () => {
    await criar(a, 'Da primeira');
    await sinc(a);
    const segunda = { db: a.db, usuario: await entrar(a.db, 'outro') };
    nuvem.uid = 'outro';
    await criar(segunda, 'Da segunda');

    expect(await sinc(segunda)).toMatchObject({ baixadas: 0, enviadas: 1 });

    expect(await titulos(segunda)).toEqual(['Da segunda']);
    expect(await titulos(a)).toEqual(['Da primeira']);
    expect(nuvem.documentos('outro')).toHaveLength(1);
    expect(nuvem.documentos(UID)).toHaveLength(1);
  });
});
