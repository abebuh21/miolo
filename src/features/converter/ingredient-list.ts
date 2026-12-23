import { DENSIDADES } from '@/features/measures/densities';
import { buscarDensidade, normalizarNome } from '@/features/measures/find-density';

import { iconeDoIngrediente } from './ingredient-icon';

export const CATEGORIAS_DE_INGREDIENTE = [
  'Laticínios',
  'Gorduras',
  'Farinhas',
  'Fermentos',
  'Açúcares',
  'Chocolates',
  'Grãos e massas',
  'Frutas',
] as const;
export type CategoriaDeIngrediente = (typeof CATEGORIAS_DE_INGREDIENTE)[number];

// Escolha editorial para o filtro da folha: a tabela de densidades não tem categoria. Quem não está
// aqui (sal, água, cacau, aveia...) aparece só em "Todas".
const CATEGORIA_POR_NOME: Readonly<Record<string, CategoriaDeIngrediente>> = {
  leite: 'Laticínios',
  'leite em pó': 'Laticínios',
  'leite condensado': 'Laticínios',
  'leite de coco': 'Laticínios',
  leitelho: 'Laticínios',
  'requeijão cremoso': 'Laticínios',
  'creme de leite': 'Laticínios',
  iogurte: 'Laticínios',
  'cream cheese': 'Laticínios',
  'queijo parmesão ralado': 'Laticínios',
  'queijo ralado': 'Laticínios',
  manteiga: 'Gorduras',
  'óleo vegetal': 'Gorduras',
  'óleo de coco': 'Gorduras',
  'pasta de amendoim': 'Gorduras',
  azeite: 'Gorduras',
  banha: 'Gorduras',
  'gordura vegetal': 'Gorduras',
  'farinha de trigo': 'Farinhas',
  'farinha integral': 'Farinhas',
  'farinha com fermento': 'Farinhas',
  'farinha de rosca': 'Farinhas',
  'polvilho azedo': 'Farinhas',
  'amido de milho': 'Farinhas',
  'fubá': 'Farinhas',
  'fermento biológico seco': 'Fermentos',
  'fermento químico': 'Fermentos',
  'bicarbonato de sódio': 'Fermentos',
  'açúcar refinado': 'Açúcares',
  'açúcar mascavo': 'Açúcares',
  'açúcar de confeiteiro': 'Açúcares',
  mel: 'Açúcares',
  melado: 'Açúcares',
  'chocolate meio amargo': 'Chocolates',
  'gotas de chocolate': 'Chocolates',
  'arroz branco': 'Grãos e massas',
  quinoa: 'Grãos e massas',
  'coco ralado': 'Frutas',
  'castanhas picadas': 'Frutas',
};

export type OpcaoDeIngrediente = {
  nome: string;
  apelidos: readonly string[];
  categoria?: string;
  /** O ícone das trocas, quando a lista vem delas; sem ele, o ícone é achado pelo nome. */
  slug?: string;
};

/**
 * Os ingredientes que a escolha oferece, em ordem alfabética: os que têm densidade (sem ela não há
 * peso para mostrar) e ícone. Os que a tabela tem mas ainda não têm ícone entram quando o ganharem.
 */
export const INGREDIENTES_DO_CONVERSOR: readonly OpcaoDeIngrediente[] = DENSIDADES.filter(
  ({ nome }) => iconeDoIngrediente(nome) !== null,
)
  .map(({ nome, apelidos }) => ({ nome, apelidos, categoria: CATEGORIA_POR_NOME[nome] }))
  .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));

/** Procura no nome e nos apelidos, sem diferenciar acento nem maiúsculas; com `categoria`, só nela. */
export function filtrarIngredientes(
  lista: readonly OpcaoDeIngrediente[],
  busca: string,
  categoria?: string,
): OpcaoDeIngrediente[] {
  const termo = normalizarNome(busca);
  return lista.filter(
    (item) =>
      (categoria === undefined || item.categoria === categoria) &&
      (termo === '' ||
        [item.nome, ...item.apelidos].some((texto) => normalizarNome(texto).includes(termo))),
  );
}

/** "óleo vegetal" → "Óleo vegetal". */
export function nomeParaExibir(nome: string): string {
  const limpo = nome.trim();
  return limpo.charAt(0).toLocaleUpperCase('pt-BR') + limpo.slice(1);
}

/** Dois nomes que levam ao mesmo ingrediente ("óleo" e "Óleo vegetal"). */
export function mesmoIngrediente(a: string, b: string): boolean {
  if (normalizarNome(a) === normalizarNome(b)) return true;
  const densidadeA = buscarDensidade(a);
  return densidadeA !== null && densidadeA === buscarDensidade(b);
}
