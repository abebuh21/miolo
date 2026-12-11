/** Ids dos ingredientes que a pessoa já separou. */
export type Marcados = ReadonlySet<number>;

export type Progresso = {
  feitos: number;
  total: number;
  completo: boolean;
};

export function alternar(marcados: Marcados, id: number): Marcados {
  const novos = new Set(marcados);
  if (!novos.delete(id)) novos.add(id);
  return novos;
}

export function contarProgresso(
  marcados: Marcados,
  ingredientes: readonly { id: number }[],
): Progresso {
  const total = ingredientes.length;
  const feitos = ingredientes.filter(({ id }) => marcados.has(id)).length;
  return { feitos, total, completo: total > 0 && feitos === total };
}

export function limpar(): Marcados {
  return new Set();
}
