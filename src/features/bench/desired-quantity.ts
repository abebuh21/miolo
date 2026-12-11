import { lerNumero } from '@/features/recipes/form-state';

export const QUANTIDADE_MINIMA = 1;
export const QUANTIDADE_MAXIMA = 999;

export function limitarQuantidade(valor: number): number {
  return Math.min(QUANTIDADE_MAXIMA, Math.max(QUANTIDADE_MINIMA, valor));
}

/** Lê o que foi digitado, com vírgula ou ponto. `null` se não for um número de 1 a 999. */
export function lerQuantidade(texto: string): number | null {
  const valor = lerNumero(texto);
  if (valor === null || !(valor >= QUANTIDADE_MINIMA && valor <= QUANTIDADE_MAXIMA)) return null;
  return valor;
}

/**
 * O parâmetro da rota, se houver, vence a base. A base não é limitada: uma receita de
 * meia forma precisa abrir em ×1.
 */
export function quantidadeInicial(parametro: string | undefined, base: number): number {
  const pedida = lerNumero(parametro ?? '');
  return pedida !== null && pedida > 0 ? limitarQuantidade(pedida) : base;
}

/** Vai para o próximo inteiro: de 5,3 para 6. */
export function aumentarQuantidade(atual: number): number {
  return Math.max(atual, limitarQuantidade(Math.floor(atual) + 1));
}

/** Vai para o inteiro anterior: de 5,3 para 5. */
export function diminuirQuantidade(atual: number): number {
  return Math.min(atual, limitarQuantidade(Math.ceil(atual) - 1));
}
