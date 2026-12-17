import { useEffect, useState } from 'react';

/**
 * O texto só muda depois de `atrasoMs` sem novas mudanças. Serve para o leitor de tela: o resultado
 * aparece a cada tecla, mas só é anunciado quando a pessoa para de digitar.
 */
export function useTextoAdiado(texto: string, atrasoMs = 700): string {
  const [atual, setAtual] = useState(texto);

  useEffect(() => {
    if (texto === atual) return;
    const espera = setTimeout(() => setAtual(texto), atrasoMs);
    return () => clearTimeout(espera);
  }, [texto, atual, atrasoMs]);

  return atual;
}
