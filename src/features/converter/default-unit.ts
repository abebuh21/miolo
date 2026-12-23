import { buscarDensidade } from '@/features/measures/find-density';
import type { UnidadeDeMedida } from '@/features/measures/units';

const LIQUIDOS = new Set([
  'leite',
  'óleo vegetal',
  'azeite',
  'água',
  'mel',
  'leitelho',
  'leite de coco',
  'essência de baunilha',
  'melado',
  'molho de tomate',
]);

/** A unidade em que o ingrediente costuma ser medido: ml para líquidos, g para o resto. */
export function unidadeUsualDoIngrediente(ingrediente: string): UnidadeDeMedida {
  const entrada = buscarDensidade(ingrediente);
  return entrada && LIQUIDOS.has(entrada.nome) ? 'ml' : 'g';
}
