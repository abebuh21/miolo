/** RN02: F = quantidade desejada / quantidade base. */
export function fatorDeEscala(desejado: number, base: number): number {
  if (!(base > 0) || !Number.isFinite(base)) {
    throw new RangeError('O rendimento base precisa ser maior que zero.');
  }
  if (!(desejado > 0) || !Number.isFinite(desejado)) {
    throw new RangeError('A quantidade desejada precisa ser maior que zero.');
  }
  return desejado / base;
}

/** `null` é "a gosto" e continua assim. Sem `escala`, a quantidade não muda. */
export function escalarQuantidade(
  quantidade: number | null,
  fator: number,
  escala: boolean,
): number | null {
  if (quantidade === null || !escala) return quantidade;
  return quantidade * fator;
}

export function escalarIngredientes<T extends { quantidade: number | null; escala: boolean }>(
  ingredientes: readonly T[],
  fator: number,
): T[] {
  return ingredientes.map((ingrediente) => ({
    ...ingrediente,
    quantidade: escalarQuantidade(ingrediente.quantidade, fator, ingrediente.escala),
  }));
}
