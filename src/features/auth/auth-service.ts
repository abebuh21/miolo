import type { SQLiteDatabase } from 'expo-sqlite';

import {
  atualizarPerfil as gravarPerfil,
  atualizarSenha as gravarSenha,
  criarUsuario,
  excluirUsuario,
  obterUsuarioPorEmail,
  obterUsuarioPorId,
  semSenha,
  type Usuario,
  type UsuarioComSenha,
} from '@/db/users-repository';
import { ErroDeDominio } from '@/features/recipes/errors';

import { ErroDeConta } from './errors';
import type { LimiteDeTentativas } from './login-attempts';
import { conferirSenha, criarCredencial, type CriptoDoAparelho } from './password-hash';
import {
  validarCadastro,
  validarLogin,
  validarPerfil,
  validarTrocaDeSenha,
  type ErrosDeCampo,
} from './validation';

/** O que está guardado no aparelho sobre quem está usando o app. */
export type SessaoGuardada = { tipo: 'usuario'; usuarioId: number } | { tipo: 'visitante' };

/** Onde a sessão fica (expo-secure-store no aparelho). Nunca o SQLite. */
export type ArmazenamentoDeSessao = {
  ler: () => Promise<SessaoGuardada | null>;
  gravar: (sessao: SessaoGuardada) => Promise<void>;
  limpar: () => Promise<void>;
};

export type SessaoDoApp = { tipo: 'usuario'; usuario: Usuario } | { tipo: 'visitante' } | null;

export type EntradaDeCadastro = {
  nome: string;
  email: string;
  senha: string;
  confirmacao: string;
  aceitouTermos: boolean;
};

/**
 * A conta é local: vive só neste aparelho. Esta interface existe para que uma conta em
 * servidor possa entrar no lugar da local sem mexer nas telas.
 */
export interface AuthService {
  cadastrar(entrada: EntradaDeCadastro): Promise<Usuario>;
  entrar(entrada: { email: string; senha: string }): Promise<Usuario>;
  /** Modo sem conta (RN08): as receitas ficam no aparelho, sem perfil. */
  continuarSemConta(): Promise<void>;
  sair(): Promise<void>;
  usuarioAtual(): Promise<Usuario | null>;
  sessaoAtual(): Promise<SessaoDoApp>;
  excluirConta(senha: string): Promise<void>;
  atualizarPerfil(perfil: { nome: string; fotoUri: string | null }): Promise<Usuario>;
  alterarSenha(entrada: {
    senhaAtual: string;
    novaSenha: string;
    confirmacao: string;
  }): Promise<void>;
}

export type DependenciasDoAuth = {
  db: SQLiteDatabase;
  sessao: ArmazenamentoDeSessao;
  cripto: CriptoDoAparelho;
  tentativas: LimiteDeTentativas;
  /** Apaga um arquivo do app (foto de perfil). Falha silenciosa fica por conta de quem passa. */
  removerArquivo: (uri: string) => Promise<void>;
  agora?: () => Date;
};

const CREDENCIAIS_INVALIDAS = 'E-mail ou senha incorretos.';

function lancarSeHouverErros(erros: ErrosDeCampo<string>): void {
  const mensagens = Object.values(erros) as string[];
  if (mensagens.length > 0) {
    throw new ErroDeConta('VALIDACAO', mensagens[0], { campos: erros as Record<string, string> });
  }
}

export function criarAuthServiceLocal(dependencias: DependenciasDoAuth): AuthService {
  const { db, sessao, cripto, tentativas, removerArquivo } = dependencias;
  const agora = () => dependencias.agora?.() ?? new Date();

  async function usuarioLogado(): Promise<UsuarioComSenha> {
    const guardada = await sessao.ler();
    const usuario =
      guardada?.tipo === 'usuario' ? await obterUsuarioPorId(db, guardada.usuarioId) : null;
    if (!usuario) throw new ErroDeConta('SEM_SESSAO', 'Entre na sua conta para continuar.');
    return usuario;
  }

  function exigirSemEspera(email: string) {
    const espera = tentativas.segundosDeEspera(email, agora());
    if (espera > 0) {
      throw new ErroDeConta(
        'BLOQUEADO',
        `Muitas tentativas seguidas. Espere ${espera} segundos e tente de novo.`,
        { segundosDeEspera: espera },
      );
    }
  }

  /** Confere a senha de quem está logado, contando o erro como tentativa. */
  async function exigirSenhaCerta(usuario: UsuarioComSenha, senha: string, campo: string) {
    exigirSemEspera(usuario.email);
    if (!(await conferirSenha(senha, usuario, cripto))) {
      tentativas.registrarFalha(usuario.email, agora());
      exigirSemEspera(usuario.email);
      throw new ErroDeConta('SENHA_INCORRETA', 'A senha não confere. Confira e tente de novo.', {
        campos: { [campo]: 'A senha não confere. Confira e tente de novo.' },
      });
    }
    tentativas.registrarSucesso(usuario.email);
  }

  return {
    async cadastrar(entrada) {
      lancarSeHouverErros(validarCadastro(entrada));

      const credencial = await criarCredencial(entrada.senha, cripto);
      try {
        const usuario = await criarUsuario(
          db,
          { nome: entrada.nome, email: entrada.email, ...credencial },
          agora(),
        );
        await sessao.gravar({ tipo: 'usuario', usuarioId: usuario.id });
        return usuario;
      } catch (erro) {
        if (erro instanceof ErroDeDominio && erro.codigo === 'EMAIL_EM_USO') {
          const mensagem = 'Já existe uma conta com esse e-mail. Entre nela ou use outro e-mail.';
          throw new ErroDeConta('EMAIL_EM_USO', mensagem, { campos: { email: mensagem } });
        }
        throw erro;
      }
    },

    async entrar({ email, senha }) {
      lancarSeHouverErros(validarLogin({ email, senha }));
      exigirSemEspera(email);

      const usuario = await obterUsuarioPorEmail(db, email);
      const confere = usuario ? await conferirSenha(senha, usuario, cripto) : false;
      if (!usuario || !confere) {
        tentativas.registrarFalha(email, agora());
        exigirSemEspera(email);
        throw new ErroDeConta('CREDENCIAIS_INVALIDAS', CREDENCIAIS_INVALIDAS);
      }

      tentativas.registrarSucesso(email);
      await sessao.gravar({ tipo: 'usuario', usuarioId: usuario.id });
      return semSenha(usuario);
    },

    continuarSemConta: () => sessao.gravar({ tipo: 'visitante' }),

    sair: () => sessao.limpar(),

    async usuarioAtual() {
      const atual = await this.sessaoAtual();
      return atual?.tipo === 'usuario' ? atual.usuario : null;
    },

    async sessaoAtual() {
      const guardada = await sessao.ler();
      if (guardada?.tipo === 'visitante') return { tipo: 'visitante' };
      if (guardada?.tipo === 'usuario') {
        const usuario = await obterUsuarioPorId(db, guardada.usuarioId);
        if (usuario) return { tipo: 'usuario', usuario: semSenha(usuario) };
        // Conta que não existe mais: a sessão guardada não vale nada.
        await sessao.limpar();
      }
      return null;
    },

    async excluirConta(senha) {
      const usuario = await usuarioLogado();
      await exigirSenhaCerta(usuario, senha, 'senha');

      await excluirUsuario(db, usuario.id);
      if (usuario.fotoUri) await removerArquivo(usuario.fotoUri);
      await sessao.limpar();
    },

    async atualizarPerfil(perfil) {
      lancarSeHouverErros(validarPerfil(perfil));
      const usuario = await usuarioLogado();

      const atualizado = await gravarPerfil(db, usuario.id, perfil);
      if (usuario.fotoUri && usuario.fotoUri !== perfil.fotoUri) {
        await removerArquivo(usuario.fotoUri);
      }
      return atualizado;
    },

    async alterarSenha(entrada) {
      lancarSeHouverErros(validarTrocaDeSenha(entrada));
      const usuario = await usuarioLogado();
      await exigirSenhaCerta(usuario, entrada.senhaAtual, 'senhaAtual');

      await gravarSenha(db, usuario.id, await criarCredencial(entrada.novaSenha, cripto));
    },
  };
}
