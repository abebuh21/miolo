export type ValorDigitado =
  | { tipo: 'vazio' }
  | { tipo: 'invalido' }
  | { tipo: 'valor'; valor: number };

// Dígitos com no máximo um separador decimal, que pode ser vírgula ou ponto ("2,5", "2.5", ",5").
const FORMATO = /^(\d+[.,]?\d*|[.,]\d+)$/;

/** Lê o que foi digitado no campo de valor. Zero, negativo e texto que não é número são inválidos. */
export function lerValorDigitado(texto: string): ValorDigitado {
  const limpo = texto.trim();
  if (limpo === '') return { tipo: 'vazio' };
  if (!FORMATO.test(limpo)) return { tipo: 'invalido' };

  const valor = Number(limpo.replace(',', '.'));
  if (!Number.isFinite(valor) || valor <= 0) return { tipo: 'invalido' };
  return { tipo: 'valor', valor };
}
