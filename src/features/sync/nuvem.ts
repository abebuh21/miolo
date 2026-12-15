/** O que a sincronização precisa da nuvem. Nada do SDK aparece aqui. */
import type { DocumentoDeReceita, MarcaDeExclusao } from './documento';

export const TAMANHO_DA_PAGINA = 300;
export const OPERACOES_POR_LOTE = 400;

export type DocumentoNaNuvem = {
  id: string;
  /** O documento sem `servidorAtualizadoEm`, como veio. */
  dados: Record<string, unknown>;
  /** Texto de `textoDoHorario`, ou `null` se faltar. */
  servidorAtualizadoEm: string | null;
};

export type PaginaDeReceitas = {
  documentos: DocumentoNaNuvem[];
  /** Devolva em `lerReceitas` para a página seguinte; `null` acabou. */
  proxima: unknown;
};

export type PessoaNaNuvem = { salvas: string[]; atualizadoEm: string };

export type Gravacao = { uuid: string; documento: DocumentoDeReceita | MarcaDeExclusao };

export interface ArmazenamentoNaNuvem {
  /** `uid` de quem está logado na nuvem, ou `null`. */
  uidLogado(): Promise<string | null>;
  /** Receitas e marcas com horário do servidor `>= desde`, da mais antiga para a mais nova. */
  lerReceitas(uid: string, desde: string | null, proxima: unknown): Promise<PaginaDeReceitas>;
  lerPessoa(uid: string): Promise<Record<string, unknown> | null>;
  gravarPessoa(uid: string, pessoa: PessoaNaNuvem): Promise<void>;
  /** Tudo ou nada. Só termina depois de o servidor confirmar. */
  gravarLote(uid: string, itens: Gravacao[]): Promise<void>;
  /**
   * Apaga receitas e marcas, em páginas, e por último o documento da pessoa. Repetir não dá erro.
   * `antesDeApagar` roda uma vez, antes da primeira exclusão: se não rodou, nada foi apagado.
   */
  apagarTudo(uid: string, antesDeApagar?: () => Promise<void>): Promise<void>;
}

export const DOCUMENTOS_POR_EXCLUSAO = 400;

/** Falha da nuvem, só com o código (`unavailable`, `permission-denied`, ...). */
export class ErroDaNuvem extends Error {
  readonly name = 'ErroDaNuvem';

  constructor(readonly code: string) {
    super(`Falha na nuvem (${code}).`);
  }
}

/** Horário do servidor como texto que ordena igual ao horário. */
export const textoDoHorario = (segundos: number, nanos: number) =>
  `${String(segundos).padStart(12, '0')}.${String(nanos).padStart(9, '0')}`;

export function horarioDoTexto(texto: string): { segundos: number; nanos: number } {
  const [segundos, nanos] = texto.split('.');
  return { segundos: Number(segundos), nanos: Number(nanos) };
}
