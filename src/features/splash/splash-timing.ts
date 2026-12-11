/** A animação do Figma leva cerca de 3 s (RF15). */
export const DURACAO_MINIMA_MS = 3000;
/** Com "reduzir movimento" não há animação a esperar: só um instante com o logo parado. */
export const DURACAO_MINIMA_SEM_ANIMACAO_MS = 1200;
/** Se algo demorar mais que isso, a splash sai e o app mostra o que der. */
export const DURACAO_MAXIMA_MS = 4000;

type Entrada = {
  /** Instante em que a splash começou, em ms. */
  inicio: number;
  /** Instante em que fontes e banco ficaram prontos, ou `null` se ainda não ficaram. */
  pronto: number | null;
  minimo?: number;
  maximo?: number;
};

export const duracaoMinima = (reduzirMovimento: boolean) =>
  reduzirMovimento ? DURACAO_MINIMA_SEM_ANIMACAO_MS : DURACAO_MINIMA_MS;

/** Quando a splash começa a sair: `max(início + mínimo, pronto)`, nunca depois de `início + máximo`. */
export function instanteDeSaida({
  inicio,
  pronto,
  minimo = DURACAO_MINIMA_MS,
  maximo = DURACAO_MAXIMA_MS,
}: Entrada): number {
  const desejado = Math.max(inicio + minimo, pronto ?? Infinity);
  return Math.min(desejado, inicio + maximo);
}

/** Quanto falta, em ms, para a splash começar a sair. Nunca negativo. */
export function esperaAteSair(entrada: Entrada & { agora: number }): number {
  return Math.max(0, instanteDeSaida(entrada) - entrada.agora);
}
