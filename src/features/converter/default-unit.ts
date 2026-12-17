import { buscarDensidade } from '@/features/measures/find-density';
import type { UnidadeDeMedida } from '@/features/measures/units';

/** Os ingredientes que a pessoa costuma medir em ml. Todos os outros, em g. */
const LIQUIDOS = new Set(['leite', 'óleo vegetal', 'azeite', 'água', 'mel']);

/** A unidade em que o ingrediente costuma ser medido: ml para líquidos, g para o resto. */
export function unidadeUsualDoIngrediente(ingrediente: string): UnidadeDeMedida {
  const entrada = buscarDensidade(ingrediente);
  return entrada && LIQUIDOS.has(entrada.nome) ? 'ml' : 'g';
}
