import { decomporNumero, decomporPesoOuVolume, type NumeroDecomposto } from './number-rule';
import type { UnidadeDeMedida } from './units';

const GLIFOS: Record<string, string> = {
  '1/8': '⅛',
  '1/4': '¼',
  '1/3': '⅓',
  '1/2': '½',
  '2/3': '⅔',
  '3/4': '¾',
};

const ALTO = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const BAIXO = '₀₁₂₃₄₅₆₇₈₉';

function empilhar(num: number, den: number): string {
  const com = (n: number, digitos: string) => [...String(n)].map((d) => digitos[Number(d)]).join('');
  return `${com(num, ALTO)}⁄${com(den, BAIXO)}`;
}

function virgula(valor: number): string {
  return String(valor).replace('.', ',');
}

function rotulo(unidade: UnidadeDeMedida, plural: boolean): string {
  switch (unidade) {
    case 'g':
      return 'g';
    case 'ml':
      return 'ml';
    case 'xícara':
      return plural ? 'xícaras' : 'xícara';
    case 'colher de sopa':
      return 'col. sopa';
    case 'colher de chá':
      return 'col. chá';
  }
}

/**
 * Escreve o número de uma medida caseira: "6⅔", "¹⁄₁₆", "0,4", "20". Devolve também se o texto
 * difere do valor real (para o "≈").
 */
export function formatarNumeroDeMedida(valor: number): { texto: string; aproximado: boolean } {
  return escrever(decomporNumero(valor));
}

function escrever(n: NumeroDecomposto): { texto: string; aproximado: boolean } {
  if (n.tipo === 'inteiro') return { texto: String(n.inteiro), aproximado: n.aproximado };
  if (n.tipo === 'decimal') return { texto: virgula(n.valor), aproximado: n.aproximado };

  const glifo = GLIFOS[`${n.num}/${n.den}`];
  const fracao = glifo ?? empilhar(n.num, n.den);
  const texto = n.inteiro === 0 ? fracao : `${n.inteiro}${fracao}`;
  return { texto, aproximado: n.aproximado };
}

/**
 * "6⅔ col. sopa", "≈ 0,4 xícara", "≈ 91 g". `aproximado` força o "≈" para o que passou pela
 * densidade, mesmo que o número caiba certinho. Colheres e xícaras usam frações; g e ml, não.
 */
export function formatarMedida(
  valor: number,
  unidade: UnidadeDeMedida,
  opcoes: { aproximado?: boolean } = {},
): string {
  const { texto, aproximado } =
    unidade === 'g' || unidade === 'ml'
      ? escrever(decomporPesoOuVolume(valor))
      : formatarNumeroDeMedida(valor);
  const marca = aproximado || opcoes.aproximado ? '≈ ' : '';
  return `${marca}${texto} ${rotulo(unidade, valor > 1)}`;
}
