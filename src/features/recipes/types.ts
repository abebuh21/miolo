/** A ordem é a da interface: filtros da Estante e seletor do cadastro. */
export const CATEGORIAS = [
  'paes',
  'tortas',
  'bolos',
  'doces',
  'fit',
  'primeiros-passos',
  'massas',
  'salgados',
  'sopas',
  'outros',
] as const;
export type Categoria = (typeof CATEGORIAS)[number];

export const NIVEIS = ['facil', 'medio', 'dificil'] as const;
export type Nivel = (typeof NIVEIS)[number];

export const UNIDADES_INGREDIENTE = [
  'g',
  'ml',
  'un',
  'colher de sopa',
  'colher de chá',
  'xícara',
  'pitada',
] as const;
export type UnidadeIngrediente = (typeof UNIDADES_INGREDIENTE)[number];

export type Origem = 'nativa' | 'usuario';

export type Ingrediente = {
  id: number;
  posicao: number;
  nome: string;
  /** `null` significa "a gosto". */
  quantidade: number | null;
  unidade: UnidadeIngrediente;
  escala: boolean;
  substituto: string | null;
};

export type Passo = {
  id: number;
  posicao: number;
  titulo: string;
  instrucao: string;
  /** `null` significa "sem timer". */
  duracaoSeg: number | null;
};

/** Dados de uma receita sem ingredientes e passos, como aparece nas listas. */
export type ResumoReceita = {
  id: number;
  titulo: string;
  categoria: Categoria;
  icone: string;
  origem: Origem;
  nivel: Nivel | null;
  tempoTotalMin: number | null;
  rendimentoQtd: number;
  rendimentoUnidade: string;
  videoUrl: string | null;
  /** Data ISO. Preenchida: aparece em "Minhas Receitas". */
  salvaEm: string | null;
  /** Data ISO. Preenchida: está na lixeira. */
  excluidaEm: string | null;
  criadaEm: string;
  atualizadaEm: string;
};

export type Receita = ResumoReceita & {
  ingredientes: Ingrediente[];
  passos: Passo[];
};

export type NovoIngrediente = {
  nome: string;
  quantidade: number | null;
  unidade: UnidadeIngrediente;
  /** Escala com o rendimento. Padrão: `true`. */
  escala?: boolean;
  substituto?: string | null;
};

export type NovoPasso = {
  titulo: string;
  instrucao: string;
  duracaoSeg?: number | null;
};

/** A ordem das listas define a posição de ingredientes e passos. */
export type NovaReceita = {
  titulo: string;
  categoria: Categoria;
  rendimentoQtd: number;
  rendimentoUnidade: string;
  nivel?: Nivel | null;
  tempoTotalMin?: number | null;
  videoUrl?: string | null;
  ingredientes: NovoIngrediente[];
  passos: NovoPasso[];
};

/** A edição envia o formulário inteiro: ingredientes e passos são substituídos. */
export type AtualizacaoReceita = NovaReceita;
