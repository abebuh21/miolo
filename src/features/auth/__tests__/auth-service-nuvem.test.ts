/**
 * @jest-environment node
 */
import { migrarBanco } from '@/db/migrations';
import { lerMeta } from '@/db/sync-meta';
import { bancoEmMemoria } from '@/db/testing/banco-em-memoria';
import { criarUsuario } from '@/db/users-repository';
import { VERSAO, chaveDoAceite } from '@/features/legal';

import { receitasAOferecer, responderAdocao } from '../adocao';
import type { ArmazenamentoDeSessao, AuthService, SessaoGuardada } from '../auth-service';
import { criarAuthServiceNuvem } from '../auth-service-nuvem';
import { LimiteDeTentativas } from '../login-attempts';
import { cofreFalso } from '../testing/cofre-falso';
import { loginFalso } from '../testing/login-falso';

const CADASTRO = {
  nome: 'Ana',
  email: 'Ana@Exemplo.com',
  senha: 'senha-segura',
  confirmacao: 'senha-segura',
  aceitouTermos: true,
};
const EMAIL = 'ana@exemplo.com';
const ENTRADA = { email: EMAIL, senha: 'senha-segura' };

let guardada: SessaoGuardada | null;
let removidos: string[];
let db: ReturnType<typeof bancoEmMemoria>;
let cofre: ReturnType<typeof cofreFalso>;
let firebase: ReturnType<typeof loginFalso>;
let servico: AuthService;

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
  db = bancoEmMemoria();
  cofre = cofreFalso();
  firebase = loginFalso();
  await migrarBanco(db);
  servico = criarServico();
  jest.spyOn(console, 'warn').mockImplementation(() => {});
  jest.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => jest.restoreAllMocks());

/** Um serviço novo sobre o mesmo banco, cofre e Firebase: é o app sendo reaberto. */
function criarServico() {
  return criarAuthServiceNuvem({
    db,
    sessao,
    provedor: firebase.provedor,
    tentativas: new LimiteDeTentativas(cofre),
    removerArquivo: async (uri) => {
      removidos.push(uri);
    },
    // A nuvem e a pausa são testadas em `exclusao-de-conta.test.ts`.
    nuvem: { apagarTudo: async () => {} },
    sincronizacao: { pausar: async () => {}, retomar: () => {}, reiniciar: async () => {} },
    esperaMaximaMs: 20,
  });
}

const usuarios = () => db.getAllAsync<Record<string, unknown>>('SELECT * FROM usuarios');

const inserirReceita = (titulo: string, dono = 0) =>
  db.runAsync(
    `INSERT INTO recipes (titulo, categoria, icone, origem, rendimento_qtd, rendimento_unidade,
       usuario_id, criada_em, atualizada_em)
     VALUES (?, 'doces', 'doces', 'usuario', 1, 'porção', ?, '2026-01-01', '2026-01-01')`,
    [titulo, dono],
  );

const falha = (promessa: Promise<unknown>) =>
  promessa.then(
    () => null,
    (erro) => erro,
  );

describe('cadastro', () => {
  it('cria a conta no Firebase e o usuário do aparelho, já logado', async () => {
    const usuario = await servico.cadastrar(CADASTRO);

    expect(usuario).toMatchObject({ nome: 'Ana', email: EMAIL });
    expect(guardada).toEqual({ tipo: 'usuario', usuarioId: usuario.id });
    expect(firebase.conta(EMAIL)).toMatchObject({ nome: 'Ana' });
    expect(firebase.chamadas).toContain('enviarVerificacaoDeEmail');
  });

  it('anota no aparelho a versão dos textos aceitos', async () => {
    const { id } = await servico.cadastrar(CADASTRO);

    await expect(lerMeta(db, chaveDoAceite(id))).resolves.toBe(VERSAO);
  });

  it('sem conta, não anota aceite', async () => {
    await servico.continuarSemConta();

    await expect(
      db.getAllAsync("SELECT * FROM meta WHERE chave LIKE 'legal.%'"),
    ).resolves.toEqual([]);
  });

  it('não guarda a senha no aparelho', async () => {
    await servico.cadastrar(CADASTRO);

    const tudo = JSON.stringify([
      await usuarios(),
      await db.getAllAsync('SELECT * FROM meta'),
      cofre.texto,
      guardada,
    ]);
    expect(tudo).not.toContain('senha-segura');
  });

  it('valida antes de falar com o Firebase', async () => {
    await expect(
      servico.cadastrar({ ...CADASTRO, aceitouTermos: false }),
    ).rejects.toMatchObject({ codigo: 'VALIDACAO' });
    expect(firebase.chamadas).toEqual([]);
  });

  it('e-mail repetido aponta o campo', async () => {
    await servico.cadastrar(CADASTRO);

    await expect(servico.cadastrar(CADASTRO)).rejects.toMatchObject({
      codigo: 'EMAIL_EM_USO',
      detalhes: { campos: { email: 'Já existe uma conta com esse e-mail.' } },
    });
    expect(await usuarios()).toHaveLength(1);
  });

  it('senha recusada pelo Firebase aponta o campo', async () => {
    firebase.falhar('criarConta', 'auth/weak-password');

    await expect(servico.cadastrar(CADASTRO)).rejects.toMatchObject({
      codigo: 'SENHA_FRACA',
      detalhes: { campos: { senha: 'Escolha uma senha mais forte.' } },
    });
  });

  it('sem rede, não grava nada', async () => {
    firebase.ficarSemRede();

    await expect(servico.cadastrar(CADASTRO)).rejects.toMatchObject({ codigo: 'SEM_CONEXAO' });

    expect(await usuarios()).toEqual([]);
    expect(guardada).toBeNull();
  });

  it('segue em frente se o nome e a confirmação falharem', async () => {
    firebase.falhar('atualizarNome', 'auth/network-request-failed');
    firebase.falhar('enviarVerificacaoDeEmail', 'auth/too-many-requests');

    await expect(servico.cadastrar(CADASTRO)).resolves.toMatchObject({ nome: 'Ana' });
  });
});

describe('login', () => {
  beforeEach(async () => {
    await servico.cadastrar(CADASTRO);
    await servico.sair();
  });

  it('volta ao mesmo usuário do aparelho', async () => {
    const usuario = await servico.entrar(ENTRADA);

    expect(await usuarios()).toHaveLength(1);
    expect(guardada).toEqual({ tipo: 'usuario', usuarioId: usuario.id });
  });

  it('recria o usuário do aparelho que faltar, com o nome do Firebase', async () => {
    await db.runAsync('DELETE FROM usuarios');

    await expect(servico.entrar(ENTRADA)).resolves.toMatchObject({ nome: 'Ana', email: EMAIL });
  });

  it('sem nome no Firebase, usa o começo do e-mail', async () => {
    await db.runAsync('DELETE FROM usuarios');
    firebase.conta(EMAIL)!.nome = null;

    await expect(servico.entrar(ENTRADA)).resolves.toMatchObject({ nome: 'ana' });
  });

  it('com credencial errada não diz o que errou, e bloqueia na 5ª', async () => {
    const tentar = () => falha(servico.entrar({ email: EMAIL, senha: 'senha-errada' }));

    for (let i = 0; i < 4; i++) {
      expect(await tentar()).toMatchObject({
        codigo: 'CREDENCIAIS_INVALIDAS',
        message: 'E-mail ou senha incorretos.',
      });
    }
    expect(await tentar()).toMatchObject({ codigo: 'BLOQUEADO' });

    firebase.chamadas.length = 0;
    await expect(servico.entrar(ENTRADA)).rejects.toMatchObject({ codigo: 'BLOQUEADO' });
    expect(firebase.chamadas).toEqual([]);
  });

  it('sem rede, avisa e não conta como tentativa', async () => {
    firebase.ficarSemRede();

    for (let i = 0; i < 6; i++) {
      await expect(servico.entrar(ENTRADA)).rejects.toMatchObject({ codigo: 'SEM_CONEXAO' });
    }
    expect(guardada).toBeNull();
  });

  it('um código desconhecido vai para o log sozinho, sem dados', async () => {
    firebase.falhar('entrar', 'auth/internal-error');
    const erros = jest.spyOn(console, 'error');

    await expect(servico.entrar(ENTRADA)).rejects.toMatchObject({ codigo: 'FALHA' });

    expect(erros.mock.calls).toEqual([
      ['Falha na conta na nuvem.', { code: 'auth/internal-error' }],
    ]);
  });
});

describe('sessão', () => {
  beforeEach(async () => {
    await servico.cadastrar(CADASTRO);
  });

  it('reabrir sem rede mantém a pessoa logada', async () => {
    firebase.ficarSemRede();

    expect(await criarServico().usuarioAtual()).toMatchObject({ email: EMAIL });
  });

  it('não espera para sempre um Firebase que não responde', async () => {
    firebase.provedor.aguardarPronto = () => new Promise(() => {});

    expect(await criarServico().usuarioAtual()).toMatchObject({ email: EMAIL });
  });

  it('limpa a sessão quando o Firebase não tem mais ninguém', async () => {
    firebase.esquecerUsuario();

    expect(await criarServico().sessaoAtual()).toBeNull();
    expect(guardada).toBeNull();
  });

  it('ignora e mantém intacta uma conta local antiga', async () => {
    const antiga = await criarUsuario(db, {
      nome: 'Antiga',
      email: 'antiga@exemplo.com',
      senhaHash: 'sha256$1$00',
      sal: '00',
    });
    guardada = { tipo: 'usuario', usuarioId: antiga.id };

    expect(await criarServico().sessaoAtual()).toBeNull();

    expect(guardada).toBeNull();
    expect(await usuarios()).toHaveLength(2);
  });

  it('o modo sem conta não pergunta nada ao Firebase', async () => {
    await servico.continuarSemConta();
    firebase.chamadas.length = 0;

    expect(await criarServico().sessaoAtual()).toEqual({ tipo: 'visitante' });
    expect(firebase.chamadas).toEqual([]);
  });

  it('sair limpa a sessão mesmo que o Firebase falhe', async () => {
    firebase.falhar('sair', 'auth/internal-error');

    await servico.sair();

    expect(guardada).toBeNull();
  });
});

describe('perfil, senha e exclusão', () => {
  beforeEach(async () => {
    await servico.cadastrar(CADASTRO);
  });

  it('atualiza o nome no aparelho mesmo com a nuvem fora do ar', async () => {
    firebase.ficarSemRede();

    await expect(
      servico.atualizarPerfil({ nome: 'Ana Maria', fotoUri: null }),
    ).resolves.toMatchObject({ nome: 'Ana Maria' });
    expect((await usuarios())[0].nome).toBe('Ana Maria');
  });

  it('manda o nome novo para a nuvem', async () => {
    await servico.atualizarPerfil({ nome: 'Ana Maria', fotoUri: null });

    expect(firebase.conta(EMAIL)!.nome).toBe('Ana Maria');
  });

  const troca = {
    senhaAtual: 'senha-segura',
    novaSenha: 'outra-senha',
    confirmacao: 'outra-senha',
  };

  it('troca a senha no Firebase', async () => {
    await servico.alterarSenha(troca);

    expect(firebase.conta(EMAIL)!.senha).toBe('outra-senha');
  });

  it('com a senha atual errada, não troca', async () => {
    await expect(
      servico.alterarSenha({ ...troca, senhaAtual: 'senha-errada' }),
    ).rejects.toMatchObject({
      codigo: 'SENHA_INCORRETA',
      detalhes: { campos: { senhaAtual: expect.any(String) } },
    });
    expect(firebase.chamadas).not.toContain('trocarSenha');
  });

  it('exclui a conta no Firebase e os dados do aparelho', async () => {
    const [{ id }] = await usuarios();
    await servico.atualizarPerfil({ nome: 'Ana', fotoUri: 'file:///foto.jpg' });
    await inserirReceita('Da conta', id as number);
    await inserirReceita('Sem conta');

    await servico.excluirConta('senha-segura');

    expect(firebase.conta(EMAIL)).toBeUndefined();
    expect(await usuarios()).toEqual([]);
    expect(await db.getAllAsync('SELECT titulo FROM recipes')).toEqual([{ titulo: 'Sem conta' }]);
    expect(removidos).toEqual(['file:///foto.jpg']);
    expect(guardada).toBeNull();
  });

  it('com a conta já apagada, uma falha no aparelho ainda encerra a sessão', async () => {
    await db.execAsync('DROP TABLE exclusoes_pendentes');

    await expect(servico.excluirConta('senha-segura')).resolves.toBeUndefined();

    expect(firebase.conta(EMAIL)).toBeUndefined();
    expect(guardada).toBeNull();
  });

  it('sem rede, não apaga nada', async () => {
    firebase.ficarSemRede();

    await expect(servico.excluirConta('senha-segura')).rejects.toMatchObject({
      codigo: 'SEM_CONEXAO',
    });

    expect(await usuarios()).toHaveLength(1);
    expect(guardada).not.toBeNull();
  });
});

describe('recuperar senha e confirmação de e-mail', () => {
  it('termina igual com o e-mail cadastrado ou não', async () => {
    await servico.cadastrar(CADASTRO);

    await expect(servico.recuperarSenha!(EMAIL)).resolves.toBeUndefined();
    await expect(servico.recuperarSenha!('ninguem@exemplo.com')).resolves.toBeUndefined();
  });

  it('sem rede, mostra a mensagem de conexão', async () => {
    firebase.ficarSemRede();

    await expect(servico.recuperarSenha!(EMAIL)).rejects.toMatchObject({
      codigo: 'SEM_CONEXAO',
    });
  });

  it('avisa enquanto o e-mail não está confirmado', async () => {
    await servico.cadastrar(CADASTRO);
    expect(await servico.emailVerificado!()).toBe(false);

    firebase.ficarSemRede();
    expect(await servico.emailVerificado!()).toBe(false);

    firebase.ficarSemRede(false);
    firebase.conta(EMAIL)!.verificado = true;
    expect(await servico.emailVerificado!()).toBe(true);
  });

  it('reenviar traduz o excesso de pedidos', async () => {
    await servico.cadastrar(CADASTRO);
    firebase.falhar('enviarVerificacaoDeEmail', 'auth/too-many-requests');

    await expect(servico.reenviarVerificacaoDeEmail!()).rejects.toMatchObject({
      codigo: 'MUITAS_TENTATIVAS',
    });
  });
});

describe('receitas do modo sem conta', () => {
  let usuarioId: number;

  beforeEach(async () => {
    await inserirReceita('Primeira');
    await inserirReceita('Segunda');
    usuarioId = (await servico.cadastrar(CADASTRO)).id;
  });

  const donos = () => db.getAllAsync('SELECT DISTINCT usuario_id FROM recipes');

  it('cadastrar não leva nada sozinho', async () => {
    expect(await donos()).toEqual([{ usuario_id: 0 }]);
    expect(await receitasAOferecer(db, usuarioId)).toBe(2);
  });

  it('"Levar" move e não pergunta de novo', async () => {
    await responderAdocao(db, usuarioId, true);

    expect(await donos()).toEqual([{ usuario_id: usuarioId }]);
    await inserirReceita('Depois');
    expect(await receitasAOferecer(db, usuarioId)).toBe(0);
  });

  it('"Deixar" não move e não pergunta de novo', async () => {
    await responderAdocao(db, usuarioId, false);

    expect(await donos()).toEqual([{ usuario_id: 0 }]);
    expect(await receitasAOferecer(db, usuarioId)).toBe(0);
  });
});
