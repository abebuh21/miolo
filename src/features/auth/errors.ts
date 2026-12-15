export type CodigoDeErroDeConta =
  | 'VALIDACAO'
  | 'CREDENCIAIS_INVALIDAS'
  | 'BLOQUEADO'
  | 'EMAIL_EM_USO'
  | 'SENHA_INCORRETA'
  | 'SEM_SESSAO'
  // Os de baixo só acontecem com a conta na nuvem.
  | 'SENHA_FRACA'
  | 'SEM_CONEXAO'
  | 'MUITAS_TENTATIVAS'
  | 'CONTA_DESATIVADA'
  | 'LOGIN_RECENTE'
  | 'FALHA';

/** Erro esperado de conta. A interface escolhe o texto a partir do `codigo` e dos campos. */
export class ErroDeConta extends Error {
  constructor(
    readonly codigo: CodigoDeErroDeConta,
    mensagem: string,
    readonly detalhes: {
      campos?: Record<string, string>;
      /** Só em `BLOQUEADO`: quanto falta para tentar de novo. */
      segundosDeEspera?: number;
    } = {},
  ) {
    super(mensagem);
    this.name = 'ErroDeConta';
  }
}
