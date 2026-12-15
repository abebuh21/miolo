import type { SQLiteDatabase } from 'expo-sqlite';

import { naFila } from '@/db/fila';
import { gravarMeta } from '@/db/sync-meta';
import {
  atualizarPerfil as gravarPerfil,
  criarUsuarioDaNuvem,
  excluirUsuario,
  normalizarEmail,
  obterUsuarioPorFirebaseUid,
  obterUsuarioPorId,
  semSenha,
  type Usuario,
  type UsuarioComSenha,
} from '@/db/users-repository';
import { VERSAO, chaveDoAceite } from '@/features/legal';
import type { ArmazenamentoNaNuvem } from '@/features/sync/nuvem';
import { CODIGOS_DE_REDE } from '@/lib/firebase/codigos';
import { registrarAviso, registrarErro } from '@/lib/log';

import {
  exigirLiberado,
  lancarSeHouverErros,
  type ArmazenamentoDeSessao,
  type AuthService,
} from './auth-service';
import { ErroDeConta } from './errors';
import type { LimiteDeTentativas } from './login-attempts';
import type { ProvedorDeLogin, UsuarioDoProvedor } from './provedor-de-login';
import { codigoDoFirebase, traduzirErroDoFirebase } from './traduzir-erro-firebase';
import {
  validarCadastro,
  validarEmail,
  validarLogin,
  validarPerfil,
  validarTrocaDeSenha,
} from './validation';

/** Quanto esperar o Firebase quando a resposta não é indispensável (rede ruim não trava o app). */
export const ESPERA_MAXIMA_MS = 4000;

export type DependenciasDoAuthNaNuvem = {
  db: SQLiteDatabase;
  sessao: ArmazenamentoDeSessao;
  provedor: ProvedorDeLogin;
  tentativas: LimiteDeTentativas;
  removerArquivo: (uri: string) => Promise<void>;
  /** Os dados da pessoa na nuvem, para apagá-los junto com a conta. */
  nuvem: Pick<ArmazenamentoNaNuvem, 'apagarTudo'>;
  sincronizacao: {
    /** Só termina quando não houver mais ciclo da conta rodando. */
    pausar: (usuarioId: number) => Promise<void>;
    retomar: (usuarioId: number) => void;
    /** Faz o próximo ciclo repor na nuvem tudo o que está no aparelho. */
    reiniciar: (usuarioId: number) => Promise<void>;
  };
  agora?: () => Date;
  esperaMaximaMs?: number;
};

/** Para o log, só o código: o erro do Firebase pode carregar o e-mail. */
const somenteCodigo = (erro: unknown) => ({ code: codigoDoFirebase(erro) });

function traduzir(erro: unknown): ErroDeConta {
  const traduzido = traduzirErroDoFirebase(erro);
  if (traduzido.codigo === 'FALHA') {
    registrarErro('Falha na conta na nuvem.', somenteCodigo(erro));
  }
  return traduzido;
}

const SEM_CONEXAO_PARA_EXCLUIR =
  'Para excluir a conta você precisa estar online, para apagar também os dados da nuvem.';

/** `apagou`: parte da nuvem pode já ter sido apagada. */
function falhaNaExclusao(erro: unknown, apagou: boolean): ErroDeConta {
  const codigo = codigoDoFirebase(erro) ?? '';
  if (codigo === 'auth/requires-recent-login') return traduzir(erro);
  registrarAviso('Não foi possível excluir a conta.', somenteCodigo(erro));
  if (!apagou && CODIGOS_DE_REDE.includes(codigo)) {
    return new ErroDeConta('SEM_CONEXAO', SEM_CONEXAO_PARA_EXCLUIR);
  }
  return new ErroDeConta('FALHA', 'Não foi possível excluir a conta. Tente de novo.');
}

const comCampo = (erro: ErroDeConta, campo: string) =>
  new ErroDeConta(erro.codigo, erro.message, { campos: { [campo]: erro.message } });

export function criarAuthServiceNuvem(dependencias: DependenciasDoAuthNaNuvem): AuthService {
  const { db, sessao, provedor, tentativas, removerArquivo, nuvem, sincronizacao } = dependencias;
  const agora = () => dependencias.agora?.() ?? new Date();
  const esperaMaxima = dependencias.esperaMaximaMs ?? ESPERA_MAXIMA_MS;

  function comLimite<T>(promessa: Promise<T>): Promise<T> {
    let relogio: ReturnType<typeof setTimeout>;
    const estouro = new Promise<never>((_, rejeitar) => {
      relogio = setTimeout(() => rejeitar({ code: 'auth/network-request-failed' }), esperaMaxima);
    });
    return Promise.race([promessa, estouro]).finally(() => clearTimeout(relogio));
  }

  /** Quem o Firebase diz que está logado. `undefined`: não deu para saber. */
  async function contaDoProvedor(): Promise<UsuarioDoProvedor | null | undefined> {
    try {
      await comLimite(provedor.aguardarPronto());
      return await provedor.usuarioAtual();
    } catch (erro) {
      registrarAviso('Não foi possível conferir a sessão na nuvem.', somenteCodigo(erro));
      return undefined;
    }
  }

  async function usuarioDaSessao(): Promise<UsuarioComSenha | null> {
    const guardada = await sessao.ler();
    if (guardada?.tipo !== 'usuario') return null;

    const usuario = await obterUsuarioPorId(db, guardada.usuarioId);
    // Conta que não existe mais, ou conta local antiga: não vale com a nuvem ligada.
    if (!usuario?.firebaseUid) {
      await sessao.limpar();
      return null;
    }
    const conta = await contaDoProvedor();
    // Na dúvida (`undefined`), a sessão do aparelho continua valendo.
    if (conta !== undefined && conta?.uid !== usuario.firebaseUid) {
      await sessao.limpar();
      return null;
    }
    return usuario;
  }

  async function usuarioLogado(): Promise<UsuarioComSenha> {
    const usuario = await usuarioDaSessao();
    if (!usuario) throw new ErroDeConta('SEM_SESSAO', 'Entre na sua conta para continuar.');
    return usuario;
  }

  /** Acha o usuário do aparelho ligado à conta, ou cria, e abre a sessão. */
  async function abrirSessao(uid: string, email: string, nome: string): Promise<Usuario> {
    const existente = await obterUsuarioPorFirebaseUid(db, uid);
    const usuario = existente
      ? semSenha(existente)
      : await criarUsuarioDaNuvem(db, { nome, email, firebaseUid: uid }, agora());
    await sessao.gravar({ tipo: 'usuario', usuarioId: usuario.id });
    return usuario;
  }

  /** Reautentica com a senha, contando a recusa como tentativa. */
  async function exigirSenhaCerta(email: string, senha: string, campo: string) {
    await exigirLiberado(tentativas, email, agora());
    try {
      await provedor.reautenticar(email, senha);
    } catch (erro) {
      const traduzido = traduzir(erro);
      if (traduzido.codigo !== 'CREDENCIAIS_INVALIDAS') throw traduzido;

      await tentativas.registrarFalha(email, agora());
      await exigirLiberado(tentativas, email, agora());
      const mensagem = 'A senha não confere. Confira e tente de novo.';
      throw new ErroDeConta('SENHA_INCORRETA', mensagem, { campos: { [campo]: mensagem } });
    }
    await tentativas.registrarSucesso(email);
  }

  async function enviarVerificacao() {
    try {
      await provedor.enviarVerificacaoDeEmail();
    } catch (erro) {
      throw traduzir(erro);
    }
  }

  return {
    async cadastrar(entrada) {
      lancarSeHouverErros(validarCadastro(entrada));
      const email = normalizarEmail(entrada.email);
      const nome = entrada.nome.trim();
      await exigirLiberado(tentativas, email, agora());

      let conta: UsuarioDoProvedor;
      try {
        conta = await provedor.criarConta(email, entrada.senha);
      } catch (erro) {
        // Aqui não é "e-mail ou senha incorretos": a pessoa está criando os dois.
        if (codigoDoFirebase(erro) === 'auth/invalid-email') {
          const mensagem = 'Informe um e-mail válido.';
          throw new ErroDeConta('VALIDACAO', mensagem, { campos: { email: mensagem } });
        }
        const traduzido = traduzir(erro);
        if (traduzido.codigo === 'EMAIL_EM_USO') throw comCampo(traduzido, 'email');
        if (traduzido.codigo === 'SENHA_FRACA') throw comCampo(traduzido, 'senha');
        throw traduzido;
      }

      // A conta já existe: o que falhar daqui para baixo na nuvem não desfaz o cadastro.
      try {
        await comLimite(provedor.atualizarNome(nome));
      } catch (erro) {
        registrarAviso('Não foi possível guardar o nome na nuvem.', somenteCodigo(erro));
      }
      try {
        await comLimite(provedor.enviarVerificacaoDeEmail());
      } catch (erro) {
        registrarAviso('Não foi possível enviar a confirmação de e-mail.', somenteCodigo(erro));
      }
      const usuario = await abrirSessao(conta.uid, email, nome);
      try {
        await naFila(db, () => gravarMeta(db, chaveDoAceite(usuario.id), VERSAO));
      } catch (erro) {
        registrarAviso('Não foi possível anotar o aceite dos termos.', erro);
      }
      return usuario;
    },

    async entrar({ email, senha }) {
      lancarSeHouverErros(validarLogin({ email, senha }));
      const normalizado = normalizarEmail(email);
      await exigirLiberado(tentativas, normalizado, agora());

      let conta: UsuarioDoProvedor;
      try {
        conta = await provedor.entrar(normalizado, senha);
      } catch (erro) {
        const traduzido = traduzir(erro);
        if (traduzido.codigo === 'CREDENCIAIS_INVALIDAS') {
          await tentativas.registrarFalha(normalizado, agora());
          await exigirLiberado(tentativas, normalizado, agora());
        }
        throw traduzido;
      }

      await tentativas.registrarSucesso(normalizado);
      // O nome de uma conta criada fora do app pode vir vazio.
      return abrirSessao(conta.uid, normalizado, conta.nome?.trim() || normalizado.split('@')[0]);
    },

    continuarSemConta: () => sessao.gravar({ tipo: 'visitante' }),

    async sair() {
      try {
        await provedor.sair();
      } catch (erro) {
        registrarAviso('Não foi possível sair da conta na nuvem.', somenteCodigo(erro));
      }
      await sessao.limpar();
    },

    async usuarioAtual() {
      const atual = await this.sessaoAtual();
      return atual?.tipo === 'usuario' ? atual.usuario : null;
    },

    async sessaoAtual() {
      const guardada = await sessao.ler();
      if (guardada?.tipo === 'visitante') return { tipo: 'visitante' };
      const usuario = await usuarioDaSessao();
      return usuario ? { tipo: 'usuario', usuario: semSenha(usuario) } : null;
    },

    async excluirConta(senha) {
      const usuario = await usuarioLogado();
      try {
        await exigirSenhaCerta(usuario.email, senha, 'senha');
      } catch (erro) {
        if (erro instanceof ErroDeConta && erro.codigo === 'SEM_CONEXAO') {
          throw new ErroDeConta('SEM_CONEXAO', SEM_CONEXAO_PARA_EXCLUIR);
        }
        throw erro;
      }

      // A nuvem vai primeiro: sem a conta, ninguém mais consegue apagar os dados de lá.
      await sincronizacao.pausar(usuario.id);
      let apagou = false;
      try {
        await nuvem.apagarTudo(usuario.firebaseUid!, async () => {
          // Antes de apagar, e não só se falhar: o app pode ser fechado no meio.
          await sincronizacao.reiniciar(usuario.id);
          apagou = true;
        });
        await provedor.excluir();
      } catch (erro) {
        sincronizacao.retomar(usuario.id);
        throw falhaNaExclusao(erro, apagou);
      }
      // A conta já não existe: falhar daqui para baixo não pode dizer que a exclusão não deu certo.
      try {
        await excluirUsuario(db, usuario.id);
        if (usuario.fotoUri) await removerArquivo(usuario.fotoUri);
      } catch (erro) {
        registrarErro('Conta excluída, mas os dados do aparelho não foram apagados.', erro);
      }
      await sessao.limpar();
    },

    async atualizarPerfil(perfil) {
      lancarSeHouverErros(validarPerfil(perfil));
      const usuario = await usuarioLogado();

      const atualizado = await gravarPerfil(db, usuario.id, perfil);
      if (usuario.fotoUri && usuario.fotoUri !== perfil.fotoUri) {
        await removerArquivo(usuario.fotoUri);
      }
      if (atualizado.nome !== usuario.nome) {
        try {
          await comLimite(provedor.atualizarNome(atualizado.nome));
        } catch (erro) {
          registrarAviso('Não foi possível atualizar o nome na nuvem.', somenteCodigo(erro));
        }
      }
      return atualizado;
    },

    async alterarSenha(entrada) {
      lancarSeHouverErros(validarTrocaDeSenha(entrada));
      const usuario = await usuarioLogado();
      await exigirSenhaCerta(usuario.email, entrada.senhaAtual, 'senhaAtual');
      try {
        await provedor.trocarSenha(entrada.novaSenha);
      } catch (erro) {
        const traduzido = traduzir(erro);
        throw traduzido.codigo === 'SENHA_FRACA' ? comCampo(traduzido, 'novaSenha') : traduzido;
      }
    },

    async recuperarSenha(email) {
      const erroNoEmail = validarEmail(email);
      lancarSeHouverErros(erroNoEmail ? { email: erroNoEmail } : {});
      try {
        await provedor.enviarRedefinicaoDeSenha(normalizarEmail(email));
      } catch (erro) {
        // Nada pode revelar se o e-mail tem conta.
        const codigo = codigoDoFirebase(erro);
        if (codigo === 'auth/user-not-found' || codigo === 'auth/invalid-email') return;
        throw traduzir(erro);
      }
    },

    reenviarVerificacaoDeEmail: enviarVerificacao,

    async emailVerificado() {
      let conta = await contaDoProvedor();
      if (conta && !conta.emailVerificado) {
        try {
          await comLimite(provedor.recarregar());
          conta = await provedor.usuarioAtual();
        } catch (erro) {
          registrarAviso('Não foi possível atualizar a confirmação.', somenteCodigo(erro));
        }
      }
      // Sem ter como saber, não mostra o aviso.
      return conta?.emailVerificado ?? true;
    },
  };
}
