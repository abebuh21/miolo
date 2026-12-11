export type EstadoDoPreparo = {
  /** Posição do passo atual, começando em 0. */
  indice: number;
  total: number;
};

export type Progresso = {
  atual: number;
  total: number;
  ehPrimeiro: boolean;
  ehUltimo: boolean;
};

export function iniciar(total: number): EstadoDoPreparo {
  return { indice: 0, total: Math.max(0, Math.floor(total)) };
}

/** No último passo, avançar conclui o preparo sem sair do intervalo. */
export function avancar(estado: EstadoDoPreparo): { estado: EstadoDoPreparo; concluido: boolean } {
  if (estado.indice >= estado.total - 1) return { estado, concluido: true };
  return { estado: { ...estado, indice: estado.indice + 1 }, concluido: false };
}

export function voltar(estado: EstadoDoPreparo): EstadoDoPreparo {
  if (estado.indice <= 0) return estado;
  return { ...estado, indice: estado.indice - 1 };
}

export function progresso(estado: EstadoDoPreparo): Progresso {
  return {
    atual: estado.indice + 1,
    total: estado.total,
    ehPrimeiro: estado.indice === 0,
    ehUltimo: estado.indice >= estado.total - 1,
  };
}
