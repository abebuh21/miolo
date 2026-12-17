import { decomporNumero, decomporPesoOuVolume } from './number-rule';
import type { UnidadeDeMedida } from './units';

type Genero = 'm' | 'f';

const UNIDADES_M = ['zero', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze', 'treze', 'catorze', 'quinze', 'dezesseis', 'dezessete', 'dezoito', 'dezenove'];
const DEZENAS = ['', '', 'vinte', 'trinta', 'quarenta', 'cinquenta', 'sessenta', 'setenta', 'oitenta', 'noventa'];
const CENTENAS_M = ['', 'cento', 'duzentos', 'trezentos', 'quatrocentos', 'quinhentos', 'seiscentos', 'setecentos', 'oitocentos', 'novecentos'];

function feminino(palavra: string): string {
  if (palavra === 'um') return 'uma';
  if (palavra === 'dois') return 'duas';
  return palavra.endsWith('entos') ? palavra.slice(0, -2) + 'as' : palavra;
}

/** Número inteiro por extenso, até 999; acima disso, os próprios algarismos. */
export function inteiroPorExtenso(n: number, genero: Genero = 'm'): string {
  if (!Number.isInteger(n) || n < 0 || n > 999) return String(n);
  const g = (p: string) => (genero === 'f' ? feminino(p) : p);
  if (n < 20) return g(UNIDADES_M[n]);
  if (n === 100) return 'cem';
  const partes: string[] = [];
  const c = Math.floor(n / 100);
  const resto = n % 100;
  if (c > 0) partes.push(g(CENTENAS_M[c]));
  if (resto >= 20) {
    const dezena = DEZENAS[Math.floor(resto / 10)];
    partes.push(resto % 10 ? `${dezena} e ${g(UNIDADES_M[resto % 10])}` : dezena);
  } else if (resto > 0) {
    partes.push(g(UNIDADES_M[resto]));
  }
  return partes.join(' e ');
}

/** Numerador e denominador por extenso: [1,3] → "um terço"; [2,3] → "dois terços". */
function fracaoPorExtenso(num: number, den: number): string {
  const nomes: Record<number, [string, string]> = {
    2: ['meio', 'meios'],
    3: ['terço', 'terços'],
    4: ['quarto', 'quartos'],
    8: ['oitavo', 'oitavos'],
  };
  if (den === 16) return `${inteiroPorExtenso(num)} dezesseis avos`;
  const [singular, plural] = nomes[den];
  return `${inteiroPorExtenso(num)} ${num > 1 ? plural : singular}`;
}

const NOMES: Record<UnidadeDeMedida, { singular: string; plural: string; genero: Genero }> = {
  g: { singular: 'grama', plural: 'gramas', genero: 'm' },
  ml: { singular: 'mililitro', plural: 'mililitros', genero: 'm' },
  xícara: { singular: 'xícara', plural: 'xícaras', genero: 'f' },
  'colher de sopa': { singular: 'colher de sopa', plural: 'colheres de sopa', genero: 'f' },
  'colher de chá': { singular: 'colher de chá', plural: 'colheres de chá', genero: 'f' },
};

/**
 * Texto para leitor de tela: "um terço de xícara", "seis colheres de sopa e dois terços",
 * "cerca de noventa e um gramas". Segue a mesma regra de números do texto na tela.
 */
export function descreverMedida(
  valor: number,
  unidade: UnidadeDeMedida,
  opcoes: { aproximado?: boolean } = {},
): string {
  const nome = NOMES[unidade];
  const n =
unidade === 'g' || unidade === 'ml' ? decomporPesoOuVolume(valor) : decomporNumero(valor);
  const cerca = n.aproximado || opcoes.aproximado ? 'cerca de ' : '';
  const g = nome.genero;

  if (n.tipo === 'inteiro') {
    return `${cerca}${inteiroPorExtenso(n.inteiro, g)} ${n.inteiro === 1 ? nome.singular : nome.plural}`;
  }
  if (n.tipo === 'decimal') {
    const [inteiro, decimais] = String(n.valor).split('.');
    const lido = decimais
      ? `${inteiroPorExtenso(Number(inteiro))} vírgula ${[...decimais].map((d) => inteiroPorExtenso(Number(d))).join(' ')}`
      : inteiroPorExtenso(Number(inteiro), g);
    return `${cerca}${lido} ${n.valor > 1 ? nome.plural : unidade === 'g' || unidade === 'ml' ? nome.singular : `de ${nome.singular}`}`;
  }
  if (n.inteiro === 0) {
    if (n.num === 1 && n.den === 2) return `${cerca}${g === 'f' ? 'meia' : 'meio'} ${nome.singular}`;
    return `${cerca}${fracaoPorExtenso(n.num, n.den)} de ${nome.singular}`;
  }
  const unidades = n.inteiro === 1 ? nome.singular : nome.plural;
  const parte = n.num === 1 && n.den === 2 ? (g === 'f' ? 'meia' : 'meio') : fracaoPorExtenso(n.num, n.den);
  return `${cerca}${inteiroPorExtenso(n.inteiro, g)} ${unidades} e ${parte}`;
}
