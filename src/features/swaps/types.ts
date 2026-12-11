/** Na ordem em que aparecem os filtros: primeiro as quatro do PRD. */
export const CATEGORIAS_TROCA = [
  'Ovos',
  'Gorduras',
  'Laticínios',
  'Fermentos',
  'Farinhas',
  'Açúcares',
  'Chocolates',
  'Frutas',
  'Temperos e outros',
] as const;
export type CategoriaTroca = (typeof CATEGORIAS_TROCA)[number];

export type OpcaoDeTroca = {
  /** O que usar no lugar, já com a proporção. */
  troca: string;
  dica: string;
};

export type Troca = {
  id: number;
  /** Também é o nome do ícone. */
  slug: string;
  nome: string;
  icone_figma: string;
  categoria: CategoriaTroca;
  /** A quanto do ingrediente as opções equivalem: "para cada 100 g". */
  referencia: string;
  /** Pelo menos uma. */
  trocas: OpcaoDeTroca[];
  /** `revisar`: o texto não veio do protótipo e ainda precisa ser conferido. */
  origem: 'figma' | 'revisar';
};
