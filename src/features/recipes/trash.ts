export const DIAS_NA_LIXEIRA = 30;

const MS_POR_DIA = 24 * 60 * 60 * 1000;

/**
 * Dias que faltam para a exclusão definitiva, arredondados para cima.
 * O prazo é contado em períodos de 24 horas, então não depende do fuso do aparelho.
 */
export function diasRestantes(excluidaEm: string, agora: Date): number {
  const decorrido = (agora.getTime() - Date.parse(excluidaEm)) / MS_POR_DIA;
  // Data ilegível: considera o prazo inteiro, para nunca apagar nada por engano.
  if (Number.isNaN(decorrido)) return DIAS_NA_LIXEIRA;

  const restantes = Math.ceil(DIAS_NA_LIXEIRA - decorrido);
  // O teto cobre o relógio do aparelho ter sido atrasado.
  return Math.min(DIAS_NA_LIXEIRA, Math.max(0, restantes));
}

export function estaExpirada(excluidaEm: string, agora: Date): boolean {
  return diasRestantes(excluidaEm, agora) === 0;
}
