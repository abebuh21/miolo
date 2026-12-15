/**
 * @jest-environment node
 */
import { createHash, randomBytes } from 'node:crypto';

import { migrarBanco } from '@/db/migrations';
import { bancoEmMemoria } from '@/db/testing/banco-em-memoria';
import { criarUsuarioDaNuvem } from '@/db/users-repository';

import {
  criarAuthServiceLocal,
  type ArmazenamentoDeSessao,
  type AuthService,
  type SessaoGuardada,
} from '../auth-service';
import { ESPERAS_EM_SEGUNDOS, LimiteDeTentativas } from '../login-attempts';
import { ITERACOES_ATUAIS, type CriptoDoAparelho } from '../password-hash';
import { cofreFalso } from '../testing/cofre-falso';

let contasDeHash = 0;
const cripto: CriptoDoAparelho = {
  sha256: async (dados) => {
    contasDeHash += 1;
    return new Uint8Array(createHash('sha256').update(dados).digest());
  },
  bytesAleatorios: (n) => new Uint8Array(randomBytes(n)),
};

const CADASTRO = {
  nome: 'Ana',
  email: 'Ana@Exemplo.com',
  senha: 'senha-segura',
  confirmacao: 'senha-segura',
  aceitouTermos: true,
};

let guardada: SessaoGuardada | null;
let relogio: Date;
let removidos: string[];
let servico: AuthService;
let db: ReturnType<typeof bancoEmMemoria>;
let cofre: ReturnType<typeof cofreFalso>;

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
  removidos = [];
  relogio = new Date('2026-05-01T10:00:00.000Z');
  db = bancoEmMemoria();
  cofre = cofreFalso();
  await migrarBanco(db);
  servico = criarServico();
});

afterEach(() => jest.restoreAllMocks());

/** Um serviço novo sobre o mesmo banco e o mesmo cofre: é o app sendo reaberto. */
function criarServico() {
  return criarAuthServiceLocal({
    db,
    sessao,
    cripto,
    tentativas: new LimiteDeTentativas(cofre),
    removerArquivo: async (uri) => {
      removidos.push(uri);
    },
    agora: () => relogio,
  });
}

/** Credencial como as gravadas antes (3000 iterações), feita à parte do código do app. */
function credencialAntiga(senha: string, iteracoes = 3000) {
  const sal = randomBytes(16);
  const sha256 = (...partes: Uint8Array[]) =>
    createHash('sha256').update(Buffer.concat(partes)).digest();

  let resumo = sha256(sal, Buffer.from(senha, 'utf8'));
  for (let i = 1; i < iteracoes; i++) resumo = sha256(resumo, sal);
  return {
    sal: sal.toString('hex'),
    senhaHash: `sha256$${iteracoes}$${resumo.toString('hex')}`,
  };
}

const lerCredencial = async () =>
  (await db.getFirstAsync<{ senha_hash: string; sal: string }>(
    'SELECT senha_hash, sal FROM usuarios',
  ))!;

async function gravarCredencialAntiga(senha: string) {
  const { senhaHash, sal } = credencialAntiga(senha);
  await db.runAsync('UPDATE usuarios SET senha_hash = ?, sal = ?', [senhaHash, sal]);
}

const tentar = (email: string, senha: string) =>
  servico.entrar({ email, senha }).then(
    () => null,
    (erro) => erro,
  );

describe('cadastro', () => {
  it('cria a conta e já deixa a pessoa logada', async () => {
    const usuario = await servico.cadastrar(CADASTRO);

    expect(usuario).toMatchObject({ nome: 'Ana', email: 'ana@exemplo.com' });
    expect(guardada).toEqual({ tipo: 'usuario', usuarioId: usuario.id });
    expect((await servico.usuarioAtual())?.id).toBe(usuario.id);
  });

  it('guarda só hash e sal, nunca a senha', async () => {
    await servico.cadastrar(CADASTRO);

    const linhas = JSON.stringify(await db.getAllAsync('SELECT * FROM usuarios'));
    expect(linhas).not.toContain('senha-segura');
  });

  it('devolve erro por campo quando os dados são inválidos', async () => {
    await expect(
      servico.cadastrar({ ...CADASTRO, email: 'x', confirmacao: 'outra' }),
    ).rejects.toMatchObject({
      codigo: 'VALIDACAO',
      detalhes: { campos: { email: expect.any(String), confirmacao: expect.any(String) } },
    });
  });

  it('recusa e-mail já usado, mesmo com outra caixa', async () => {
    await servico.cadastrar(CADASTRO);

    await expect(
      servico.cadastrar({ ...CADASTRO, email: 'ANA@exemplo.com', nome: 'Outra' }),
    ).rejects.toMatchObject({
      codigo: 'EMAIL_EM_USO',
      detalhes: { campos: { email: expect.any(String) } },
    });
  });
});

describe('login e sessão', () => {
  beforeEach(async () => {
    await servico.cadastrar(CADASTRO);
    await servico.sair();
  });

  it('entra com e-mail e senha certos', async () => {
    const usuario = await servico.entrar({ email: ' ana@exemplo.com ', senha: 'senha-segura' });

    expect(usuario.nome).toBe('Ana');
    expect(guardada).toEqual({ tipo: 'usuario', usuarioId: usuario.id });
  });

  it('usa a mesma mensagem para e-mail desconhecido e para senha errada', async () => {
    const errada = await servico
      .entrar({ email: 'ana@exemplo.com', senha: 'errada123' })
      .catch((e) => e);
    const desconhecido = await servico
      .entrar({ email: 'x@exemplo.com', senha: 'senha-segura' })
      .catch((e) => e);

    expect(errada.codigo).toBe('CREDENCIAIS_INVALIDAS');
    expect(errada.message).toBe('E-mail ou senha incorretos.');
    expect(desconhecido.message).toBe(errada.message);
  });

  it('depois de 5 erros seguidos espera 30 segundos, mesmo com a senha certa', async () => {
    for (let i = 0; i < 4; i++) {
      await servico.entrar({ email: 'ana@exemplo.com', senha: 'errada123' }).catch(() => {});
    }
    await expect(
      servico.entrar({ email: 'ana@exemplo.com', senha: 'errada123' }),
    ).rejects.toMatchObject({
      codigo: 'BLOQUEADO',
      detalhes: { segundosDeEspera: ESPERAS_EM_SEGUNDOS[0] },
    });
    await expect(
      servico.entrar({ email: 'ana@exemplo.com', senha: 'senha-segura' }),
    ).rejects.toMatchObject({
      codigo: 'BLOQUEADO',
    });

    relogio = new Date(relogio.getTime() + 31_000);
    await expect(
      servico.entrar({ email: 'ana@exemplo.com', senha: 'senha-segura' }),
    ).resolves.toBeTruthy();
  });

  it('fechar o app não zera o bloqueio, e a rodada seguinte espera 1 minuto', async () => {
    for (let i = 0; i < 5; i++) await tentar('ana@exemplo.com', 'errada123');

    servico = criarServico();
    expect(await tentar('ana@exemplo.com', 'senha-segura')).toMatchObject({ codigo: 'BLOQUEADO' });

    relogio = new Date(relogio.getTime() + 31_000);
    for (let i = 0; i < 4; i++) await tentar('ana@exemplo.com', 'errada123');
    expect(await tentar('ana@exemplo.com', 'errada123')).toMatchObject({
      codigo: 'BLOQUEADO',
      detalhes: { segundosDeEspera: 60 },
    });
  });

  it('nunca guarda a senha no cofre', async () => {
    await tentar('ana@exemplo.com', 'errada123');

    expect(cofre.texto).toContain('ana@exemplo.com');
    expect(cofre.texto).not.toContain('errada123');
  });

  it('e-mail que não existe faz a mesma conta de hash que uma senha errada', async () => {
    contasDeHash = 0;
    await tentar('ana@exemplo.com', 'errada123');
    const comConta = contasDeHash;

    contasDeHash = 0;
    await tentar('ninguem@exemplo.com', 'errada123');

    expect(comConta).toBe(ITERACOES_ATUAIS);
    expect(contasDeHash).toBe(comConta);
  });

  it('e-mail que não existe é bloqueado igual a um que existe, sem calcular hash', async () => {
    const bloquear = async (email: string) => {
      let ultimo;
      for (let i = 0; i < 5; i++) ultimo = await tentar(email, 'errada123');
      contasDeHash = 0;
      const depois = await tentar(email, 'errada123');
      expect(contasDeHash).toBe(0);
      return [ultimo, depois].map((e) => [e.codigo, e.message, e.detalhes.segundosDeEspera]);
    };

    expect(await bloquear('ninguem@exemplo.com')).toEqual(await bloquear('ana@exemplo.com'));
  });

  it('sair apaga a sessão e não apaga as receitas', async () => {
    await servico.entrar({ email: 'ana@exemplo.com', senha: 'senha-segura' });
    await db.runAsync(
      `INSERT INTO recipes (titulo, categoria, icone, origem, rendimento_qtd, rendimento_unidade,
         usuario_id, criada_em, atualizada_em) VALUES ('Bolo', 'bolos', 'bolos', 'usuario', 1, 'fatia', 1, 'a', 'a')`,
    );

    await servico.sair();

    expect(guardada).toBeNull();
    expect(await servico.usuarioAtual()).toBeNull();
    expect(await db.getAllAsync('SELECT id FROM recipes')).toHaveLength(1);
  });

  it('uma sessão de conta que não existe mais é descartada', async () => {
    guardada = { tipo: 'usuario', usuarioId: 999 };

    expect(await servico.sessaoAtual()).toBeNull();
    expect(guardada).toBeNull();
  });

  it('guarda o modo sem conta', async () => {
    await servico.continuarSemConta();

    expect(await servico.sessaoAtual()).toEqual({ tipo: 'visitante' });
    expect(await servico.usuarioAtual()).toBeNull();
  });
});

describe('hash antigo', () => {
  beforeEach(async () => {
    await servico.cadastrar(CADASTRO);
    await servico.sair();
    await gravarCredencialAntiga('senha-segura');
  });

  it('entra com ele e passa a ter o hash com as iterações atuais', async () => {
    const antes = await lerCredencial();

    expect(await tentar('ana@exemplo.com', 'senha-segura')).toBeNull();

    const depois = await lerCredencial();
    expect(depois.senha_hash.startsWith(`sha256$${ITERACOES_ATUAIS}$`)).toBe(true);
    expect(depois.sal).not.toBe(antes.sal);
    await servico.sair();
    expect(await tentar('ana@exemplo.com', 'senha-segura')).toBeNull();
  });

  it('um hash já atual não é regravado', async () => {
    await tentar('ana@exemplo.com', 'senha-segura');
    const atual = await lerCredencial();

    await tentar('ana@exemplo.com', 'senha-segura');

    expect(await lerCredencial()).toEqual(atual);
  });

  it('senha errada nunca regrava', async () => {
    const antes = await lerCredencial();

    expect(await tentar('ana@exemplo.com', 'errada123')).toMatchObject({
      codigo: 'CREDENCIAIS_INVALIDAS',
    });

    expect(await lerCredencial()).toEqual(antes);
  });

  it('se a regravação falhar, o login vale e o erro é registrado', async () => {
    const antes = await lerCredencial();
    const erroNoConsole = jest.spyOn(console, 'error').mockImplementation(() => {});
    const falha = new Error('disco cheio');
    jest.spyOn(db, 'runAsync').mockRejectedValue(falha);

    expect(await tentar('ana@exemplo.com', 'senha-segura')).toBeNull();

    expect(guardada).toMatchObject({ tipo: 'usuario' });
    expect(await lerCredencial()).toEqual(antes);
    expect(erroNoConsole).toHaveBeenCalledWith(
      'Não foi possível atualizar o hash da senha.',
      falha,
    );
  });
});

describe('perfil', () => {
  beforeEach(async () => {
    await servico.cadastrar(CADASTRO);
  });

  it('atualiza o nome e troca a foto apagando a antiga', async () => {
    await servico.atualizarPerfil({ nome: 'Ana', fotoUri: 'file:///a.jpg' });
    const atualizado = await servico.atualizarPerfil({
      nome: 'Ana Maria',
      fotoUri: 'file:///b.jpg',
    });

    expect(atualizado).toMatchObject({ nome: 'Ana Maria', fotoUri: 'file:///b.jpg' });
    expect(removidos).toEqual(['file:///a.jpg']);
  });

  it('valida o nome', async () => {
    await expect(servico.atualizarPerfil({ nome: 'A', fotoUri: null })).rejects.toMatchObject({
      codigo: 'VALIDACAO',
    });
  });

  it('troca a senha exigindo a atual, e a antiga deixa de valer', async () => {
    await expect(
      servico.alterarSenha({
        senhaAtual: 'errada123',
        novaSenha: 'nova-senha1',
        confirmacao: 'nova-senha1',
      }),
    ).rejects.toMatchObject({ codigo: 'SENHA_INCORRETA' });

    await servico.alterarSenha({
      senhaAtual: 'senha-segura',
      novaSenha: 'nova-senha1',
      confirmacao: 'nova-senha1',
    });
    await servico.sair();

    await expect(
      servico.entrar({ email: 'ana@exemplo.com', senha: 'senha-segura' }),
    ).rejects.toBeTruthy();
    await expect(
      servico.entrar({ email: 'ana@exemplo.com', senha: 'nova-senha1' }),
    ).resolves.toBeTruthy();
  });
});

describe('excluir a conta', () => {
  it('pede a senha, apaga conta, receitas e foto, e encerra a sessão', async () => {
    const usuario = await servico.cadastrar(CADASTRO);
    await servico.atualizarPerfil({ nome: 'Ana', fotoUri: 'file:///a.jpg' });
    await db.runAsync(
      `INSERT INTO recipes (titulo, categoria, icone, origem, rendimento_qtd, rendimento_unidade,
         usuario_id, criada_em, atualizada_em) VALUES ('Bolo', 'bolos', 'bolos', 'usuario', 1, 'fatia', ?, 'a', 'a')`,
      [usuario.id],
    );

    await expect(servico.excluirConta('errada123')).rejects.toMatchObject({
      codigo: 'SENHA_INCORRETA',
    });
    expect(await db.getAllAsync('SELECT id FROM usuarios')).toHaveLength(1);

    await servico.excluirConta('senha-segura');

    expect(await db.getAllAsync('SELECT id FROM usuarios')).toEqual([]);
    expect(await db.getAllAsync("SELECT id FROM recipes WHERE origem = 'usuario'")).toEqual([]);
    expect(removidos).toEqual(['file:///a.jpg']);
    expect(guardada).toBeNull();
  });

  it('sem sessão não há o que excluir', async () => {
    await expect(servico.excluirConta('qualquer')).rejects.toMatchObject({ codigo: 'SEM_SESSAO' });
  });
});

describe('contas da nuvem com a nuvem desligada', () => {
  beforeEach(async () => {
    await criarUsuarioDaNuvem(db, {
      nome: 'Bia',
      email: 'bia@exemplo.com',
      firebaseUid: 'uid-de-teste',
    });
  });

  it('o login local nunca as aceita', async () => {
    expect(await tentar('bia@exemplo.com', 'nuvem')).toMatchObject({
      codigo: 'CREDENCIAIS_INVALIDAS',
    });
  });

  it('uma sessão guardada delas não vale', async () => {
    const conta = await db.getFirstAsync<{ id: number }>('SELECT id FROM usuarios');
    guardada = { tipo: 'usuario', usuarioId: conta!.id };

    expect(await criarServico().sessaoAtual()).toBeNull();
    expect(guardada).toBeNull();
  });
});
