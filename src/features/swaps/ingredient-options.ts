import type { OpcaoDeIngrediente } from '@/features/converter/ingredient-list';

import { TROCAS } from './data';
import { categoriasDasTrocas } from './filter';

/** Os ingredientes do guia de trocas, em ordem alfabética, com o ícone e a categoria de lá. */
export const INGREDIENTES_DAS_TROCAS: readonly OpcaoDeIngrediente[] = [...TROCAS]
  .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'))
  .map(({ nome, slug, categoria }) => ({ nome, apelidos: [], categoria, slug }));

export const CATEGORIAS_DAS_TROCAS = categoriasDasTrocas(TROCAS);

const LIQUIDOS = new Set([
  'leite',
  'leitelho',
  'creme-de-leite',
  'leite-condensado',
  'leite-de-coco',
  'oleo',
  'azeite',
  'mel',
  'melado',
  'vinagre',
]);

/** A unidade em que o ingrediente costuma ser medido: ml para líquidos, un para o ovo inteiro, g para o resto. */
export function unidadeUsualDaTroca(nome: string): 'g' | 'ml' | 'un' {
  const slug = INGREDIENTES_DAS_TROCAS.find((i) => i.nome === nome)?.slug;
  if (slug === 'ovo') return 'un';
  return slug && LIQUIDOS.has(slug) ? 'ml' : 'g';
}
