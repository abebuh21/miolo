/** Desce a inicial de palavras comuns; siglas como "PF" ficam como estão. */
export function inicialMinuscula(texto: string): string {
  const nome = texto.trim();
  const comum = nome.length > 1 && nome[1] === nome[1].toLowerCase();
  return comum ? nome[0].toLowerCase() + nome.slice(1) : nome;
}
