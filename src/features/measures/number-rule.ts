/**
 * A regra única de escrita dos números do conversor. Texto na tela e texto falado leem daqui,
 * então mudar a regra é mudar só este arquivo.
 *
 * Escolha: um valor vira fração quando está a até `tolerancia` de uma das frações permitidas
 * (6⅔, ⅓, 1/16); senão, vira decimal com vírgula (0,4; 12,5), com uma casa abaixo de 10 e
 * nenhuma a partir de 10. O "≈" aparece sempre que o que se lê difere do valor de verdade.
 * Assim "≈ 0,4 xícara" (5/12 de xícara não é uma medida de cozinha) e "≈ 1/16 xícara" deixam
 * de ser duas regras e passam a ser uma só.
 */
export const REGRA_DE_NUMEROS = {
  /** Frações que existem como medida de cozinha, entre 0 e 1. */
  fracoes: [
    { num: 1, den: 16 },
    { num: 1, den: 8 },
    { num: 1, den: 4 },
    { num: 1, den: 3 },
    { num: 1, den: 2 },
    { num: 2, den: 3 },
    { num: 3, den: 4 },
  ],
  /** Distância máxima entre o valor e a fração (ou o inteiro) para usá-la no lugar dele. */
  tolerancia: 0.02,
  /** Diferença relativa abaixo da qual o texto conta como exato, sem "≈". */
  folgaDoExato: 1e-6,
  /** Casas decimais de um valor que não virou fração. */
  casasDecimais: (valor: number): number => (valor < 10 ? 1 : 0),
} as const;

export type NumeroDecomposto =
  | { tipo: 'inteiro'; inteiro: number; aproximado: boolean }
  | { tipo: 'fracao'; inteiro: number; num: number; den: number; aproximado: boolean }
  | { tipo: 'decimal'; valor: number; aproximado: boolean };

function diferente(lido: number, real: number): boolean {
  return Math.abs(lido - real) > REGRA_DE_NUMEROS.folgaDoExato * Math.max(1, Math.abs(real));
}

/** Escolhe como escrever `valor` (maior que zero) segundo `REGRA_DE_NUMEROS`. */
export function decomporNumero(valor: number): NumeroDecomposto {
  const { fracoes, tolerancia, casasDecimais } = REGRA_DE_NUMEROS;
  const base = Math.floor(valor);
  const resto = valor - base;

  const candidatos = [
    { inteiro: base, num: 0, den: 1, parte: 0 },
    ...fracoes.map((f) => ({ inteiro: base, num: f.num, den: f.den, parte: f.num / f.den })),
    { inteiro: base + 1, num: 0, den: 1, parte: 1 },
  ];
  let melhor = candidatos[0];
  for (const c of candidatos) {
    if (Math.abs(c.parte - resto) < Math.abs(melhor.parte - resto)) melhor = c;
  }
  const lido = base + melhor.parte;

  if (Math.abs(melhor.parte - resto) <= tolerancia && lido > 0) {
    const aproximado = diferente(lido, valor);
    if (melhor.num === 0) {
      return { tipo: 'inteiro', inteiro: melhor.inteiro, aproximado };
    }
    return { tipo: 'fracao', inteiro: melhor.inteiro, num: melhor.num, den: melhor.den, aproximado };
  }

  const fator = 10 ** casasDecimais(valor);
  // Um valor minúsculo não pode aparecer como zero.
  const arredondado = Math.max(Math.round(valor * fator) / fator, 1 / fator);
  return { tipo: 'decimal', valor: arredondado, aproximado: diferente(arredondado, valor) };
}

/** Peso (g) e volume (ml) não usam fração: só inteiro ou decimal, pela mesma regra de casas. */
export function decomporPesoOuVolume(valor: number): NumeroDecomposto {
  const fator = 10 ** REGRA_DE_NUMEROS.casasDecimais(valor);
  const arredondado = Math.max(Math.round(valor * fator) / fator, 1 / fator);
  const aproximado = diferente(arredondado, valor);
  return Number.isInteger(arredondado)
    ? { tipo: 'inteiro', inteiro: arredondado, aproximado }
    : { tipo: 'decimal', valor: arredondado, aproximado };
}
