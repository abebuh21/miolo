import type { ErroDeValidacao } from './validation';

export type CodigoDeErro =
  | 'VALIDACAO'
  | 'NAO_ENCONTRADA'
  | 'RECEITA_NATIVA'
  | 'RECEITA_DO_USUARIO'
  | 'NA_LIXEIRA'
  | 'FORA_DA_LIXEIRA'
  | 'EMAIL_EM_USO'
  | 'USUARIO_NAO_ENCONTRADO';

/** Erro de regra de negócio. A interface decide o que mostrar a partir do `codigo`. */
export class ErroDeDominio extends Error {
  constructor(
    readonly codigo: CodigoDeErro,
    mensagem: string,
    readonly errosDeValidacao: ErroDeValidacao[] = [],
  ) {
    super(mensagem);
    this.name = 'ErroDeDominio';
  }
}
