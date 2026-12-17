/** Unidades que o conversor entende. São os mesmos nomes usados nas receitas. */
export type UnidadeDeVolume = 'ml' | 'xícara' | 'colher de sopa' | 'colher de chá';
export type UnidadeDeMedida = UnidadeDeVolume | 'g';

/** Quantos ml cabem em cada unidade de volume. É o único lugar que fixa esses valores. */
export const ML_POR_UNIDADE: Record<UnidadeDeVolume, number> = {
  ml: 1,
  xícara: 240,
  'colher de sopa': 15,
  'colher de chá': 5,
};

export function ehVolume(unidade: UnidadeDeMedida): unidade is UnidadeDeVolume {
  return unidade !== 'g';
}

export function paraMl(valor: number, unidade: UnidadeDeVolume): number {
  return valor * ML_POR_UNIDADE[unidade];
}

export function deMl(ml: number, unidade: UnidadeDeVolume): number {
  return ml / ML_POR_UNIDADE[unidade];
}
