/**
 * @jest-environment node
 */
import { createHash, randomBytes } from 'node:crypto';

import { migrarBanco } from '@/db/migrations';
import { bancoEmMemoria } from '@/db/testing/banco-em-memoria';

import {
  criarAuthServiceLocal,
  type ArmazenamentoDeSessao,
  type AuthService,
  type SessaoGuardada,
} from '../auth-service';
import { ESPERA_EM_SEGUNDOS, LimiteDeTentativas } from '../login-attempts';
import type { CriptoDoAparelho } from '../password-hash';

const cripto: CriptoDoAparelho = {
  sha256: async (dados) => new Uint8Array(createHash('sha256').update(dados).digest()),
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
  await migrarBanco(db);
  servico = criarAuthServiceLocal({
    db,
    sessao,
    cripto,
    tentativas: new LimiteDeTentativas(),
    removerArquivo: async (uri) => {
      removidos.push(uri);
    },
    agora: () => relogio,
  });
});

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
      detalhes: { segundosDeEspera: ESPERA_EM_SEGUNDOS },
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
