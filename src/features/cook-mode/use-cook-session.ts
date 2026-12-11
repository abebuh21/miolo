import { useState } from 'react';

import { avancar, iniciar, progresso, voltar } from './session';

/** Passo atual do preparo. Só existe em memória: abrir a tela sempre começa no passo 1. */
export function useCookSession<T>(passos: readonly T[]) {
  const total = passos.length;
  const [indice, setIndice] = useState(0);
  const estado = { ...iniciar(total), indice: Math.min(indice, Math.max(total - 1, 0)) };

  return {
    passoAtual: passos[estado.indice],
    progresso: progresso(estado),
    /** `true` quando o passo avançado era o último. */
    avancar: () => {
      const proximo = avancar(estado);
      if (!proximo.concluido) setIndice(proximo.estado.indice);
      return proximo.concluido;
    },
    voltar: () => setIndice(voltar(estado).indice),
    reiniciar: () => setIndice(0),
  };
}
