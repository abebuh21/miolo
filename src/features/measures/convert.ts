import type { UnidadeIngrediente } from '@/features/recipes/types';

import { buscarDensidade } from './find-density';
import { deMl, ehVolume, paraMl, type UnidadeDeMedida } from './units';

export type EntradaDeConversao = {
  valor: number;
  /** A unidade como a receita guarda: inclui "un" e "pitada", que ficam fora da conversão. */
  unidade: UnidadeIngrediente;
  /** O nome do ingrediente, como foi escrito. */
  ingrediente: string;
};

/** A quarta caixa: peso quando a entrada é volume, volume quando a entrada é peso. */
export type QuartaCaixa =
  | { tipo: 'peso'; valor: number; unidade: 'g' }
  | { tipo: 'volume'; valor: number; unidade: 'ml' };

export type ResultadoDaConversao =
  | { tipo: 'valor-invalido' }
  /** "un" (ovos etc.) e "pitada" não se convertem, como no RF08. */
  | { tipo: 'fora-da-conversao'; motivo: 'contavel' | 'pitada' }
  /** Entrada em peso e ingrediente sem densidade: não há como chegar ao volume. */
  | { tipo: 'sem-densidade' }
  | {
      tipo: 'convertido';
      colherDeSopa: number;
      colherDeCha: number;
      xicara: number;
      /** `null` quando a entrada é volume e o ingrediente não tem densidade (peso indisponível). */
      quarta: QuartaCaixa | null;
      /** `true` quando a conta passou pela densidade, que é sempre aproximada. */
      usouDensidade: boolean;
    };

/**
 * Converte um valor para as quatro caixas do conversor. Nunca lança: o que não dá para converter
 * volta como um `tipo` próprio, para a tela decidir o que mostrar.
 */
export function converter({ valor, unidade, ingrediente }: EntradaDeConversao): ResultadoDaConversao {
  if (typeof valor !== 'number' || !Number.isFinite(valor) || valor <= 0) {
    return { tipo: 'valor-invalido' };
  }
  if (unidade === 'un') return { tipo: 'fora-da-conversao', motivo: 'contavel' };
  if (unidade === 'pitada') return { tipo: 'fora-da-conversao', motivo: 'pitada' };

  const medida: UnidadeDeMedida = unidade;
  const densidade = buscarDensidade(ingrediente)?.densidade ?? null;

  if (!ehVolume(medida)) {
    if (densidade === null) return { tipo: 'sem-densidade' };
    return caixas(valor / densidade, { tipo: 'volume', valor: valor / densidade, unidade: 'ml' }, true);
  }

  const ml = paraMl(valor, medida);
  const quarta: QuartaCaixa | null =
    densidade === null ? null : { tipo: 'peso', valor: ml * densidade, unidade: 'g' };
  return caixas(ml, quarta, false);
}

function caixas(ml: number, quarta: QuartaCaixa | null, usouDensidade: boolean): ResultadoDaConversao {
  return {
    tipo: 'convertido',
    colherDeSopa: deMl(ml, 'colher de sopa'),
    colherDeCha: deMl(ml, 'colher de chá'),
    xicara: deMl(ml, 'xícara'),
    quarta,
    usouDensidade: usouDensidade || quarta !== null,
  };
}
