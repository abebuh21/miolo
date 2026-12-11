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

function equivalenciaDe(nome: string) {
  const normalizado = normalizarTexto(nome);
  return EQUIVALENCIAS.find(({ padrao }) => padrao.test(normalizado));
}

/**
 * Como medir uma quantidade quebrada de um item contado em unidades: "≈ 30 g batido"
 * ou "≈ 3 un". Devolve `null` quando o valor é inteiro.
 */
export function medidaPratica(nome: string, quantidade: number): string | null {
  // Mesma precisão com que a quantidade aparece na tela.
  const exibida = Math.round(quantidade * 100) / 100;
  if (exibida > 0 && Number.isInteger(exibida)) return null;

  const equivalencia = equivalenciaDe(nome);
  if (!equivalencia) return `≈ ${Math.max(1, Math.round(quantidade))} un`;

  const gramas = Math.max(1, Math.round(quantidade * equivalencia.gramas));
  return `≈ ${gramas} g ${equivalencia.descricao}`;
}

/**
 * Orientação para a lista de ingredientes. Com equivalência em gramas, mostra o valor
 * e o peso juntos: "Ovos: 0,6 un (≈ 30 g batido)".
 */
export function orientarUnidade(nome: string, quantidade: number): string | null {
  const medida = medidaPratica(nome, quantidade);
  if (!medida || !equivalenciaDe(nome)) return medida;
  return `${nome}: ${formatarQuantidade(quantidade, 'un')} (${medida})`;
}
