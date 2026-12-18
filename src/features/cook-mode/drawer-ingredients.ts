import { escalarQuantidade } from '@/features/calculator/scale';
import { formatarNumero } from '@/features/calculator/format-quantity';
import { buscarDensidade } from '@/features/measures/find-density';
import type { UnidadeDeMedida } from '@/features/measures/units';
import type { Ingrediente } from '@/features/recipes/types';

export type IngredienteDaGaveta = {
  id: number;
  nome: string;
  /** O texto que vai para o campo de valor: a quantidade da receita, já na escala do preparo. */
  valor: string;
  /** A unidade da receita, que o conversor também sabe ler: g, ml, xícara e colheres. */
  unidade: UnidadeDeMedida;
};

/**
 * Os ingredientes da receita que o conversor sabe converter: os que têm densidade conhecida. Ficam de
 * fora os que não têm, os contados em unidade ou em pitada e os "a gosto", que não têm quantidade.
 */
export function ingredientesDaGaveta(
  ingredientes: readonly Ingrediente[],
  fator: number,
): IngredienteDaGaveta[] {
  return ingredientes.flatMap((i) => {
    if (i.unidade === 'un' || i.unidade === 'pitada') return [];
    if (i.quantidade === null || buscarDensidade(i.nome) === null) return [];

    const quantidade = escalarQuantidade(i.quantidade, fator, i.escala);
    if (quantidade === null) return [];
    return [{ id: i.id, nome: i.nome, valor: formatarNumero(quantidade), unidade: i.unidade }];
  });
}
