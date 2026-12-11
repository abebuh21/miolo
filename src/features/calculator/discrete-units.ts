import { normalizarTexto } from '@/features/recipes/search';

import { formatarQuantidade } from './format-quantity';

/**
 * RF08: peso aproximado de cada item que dá para fracionar na balança. O padrão é
 * comparado com o começo do nome, já sem acentos e em minúsculas.
 */
const EQUIVALENCIAS: { padrao: RegExp; gramas: number; descricao: string }[] = [
  // "Ovo de codorna" e "ovo de Páscoa" têm outro peso: ficam como itens comuns.
  { padrao: /^ovos?\b(?! de )/, gramas: 50, descricao: 'batido' },
  { padrao: /^gemas?\b/, gramas: 20, descricao: 'de gema' },
  { padrao: /^claras?\b/, gramas: 30, descricao: 'de clara' },
];

/**
 * Orientação para uma quantidade quebrada de um item contado em unidades.
 * Devolve `null` quando o valor é inteiro.
 */
export function orientarUnidade(nome: string, quantidade: number): string | null {
  // Mesma precisão com que a quantidade aparece na tela.
  const exibida = Math.round(quantidade * 100) / 100;
  if (exibida > 0 && Number.isInteger(exibida)) return null;

  const normalizado = normalizarTexto(nome);
  const equivalencia = EQUIVALENCIAS.find(({ padrao }) => padrao.test(normalizado));

  if (!equivalencia) return `≈ ${Math.max(1, Math.round(quantidade))} un`;

  const gramas = Math.max(1, Math.round(quantidade * equivalencia.gramas));
  return `${nome}: ${formatarQuantidade(quantidade, 'un')} (≈ ${gramas} g ${equivalencia.descricao})`;
}
