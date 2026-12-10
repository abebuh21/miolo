const LARGURA_PARA_TRES_COLUNAS = 520;
/** A partir desta escala de fonte, duas colunas ficam estreitas demais no celular. */
const FONTE_PARA_UMA_COLUNA = 1.5;

export function colunasDoCatalogo(largura: number, escalaDaFonte: number): number {
  if (largura >= LARGURA_PARA_TRES_COLUNAS) return 3;
  return escalaDaFonte >= FONTE_PARA_UMA_COLUNA ? 1 : 2;
}

export function agruparEmLinhas<T>(itens: T[], colunas: number): T[][] {
  const linhas: T[][] = [];
  for (let i = 0; i < itens.length; i += colunas) {
    linhas.push(itens.slice(i, i + colunas));
  }
  return linhas;
}
