export type CodigoDeErroDeConta =
  | 'VALIDACAO'
  | 'CREDENCIAIS_INVALIDAS'
  | 'BLOQUEADO'
  | 'EMAIL_EM_USO'
  | 'SENHA_INCORRETA'
  | 'SEM_SESSAO';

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
