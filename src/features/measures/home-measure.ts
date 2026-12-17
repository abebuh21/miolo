import type { UnidadeIngrediente } from '@/features/recipes/types';

import { converter } from './convert';
import { ML_POR_UNIDADE, type UnidadeDeVolume } from './units';

/** Abaixo deste volume (ml), a medida caseira é a colher de chá. */
export const LIMITE_COLHER_DE_CHA_ML = 15;
/** Acima deste volume (ml), a medida caseira é a xícara; daqui para baixo, até o limite da colher de chá, a colher de sopa. */
export const LIMITE_COLHER_DE_SOPA_ML = 60;

export type UnidadeCaseira = Extract<UnidadeDeVolume, 'xícara' | 'colher de sopa' | 'colher de chá'>;

export type MedidaCaseira = { valor: number; unidade: UnidadeCaseira };

/** Compensa a conta por densidade: 10 g de fermento dão 14,99 ml, e a pessoa lê 15. */
const CASAS_DO_VOLUME = 10;

function unidadeParaVolume(ml: number): UnidadeCaseira {
  const lido = Math.round(ml * CASAS_DO_VOLUME) / CASAS_DO_VOLUME;
  if (lido < LIMITE_COLHER_DE_CHA_ML) return 'colher de chá';
  if (lido <= LIMITE_COLHER_DE_SOPA_ML) return 'colher de sopa';
  return 'xícara';
}

type Entrada = {
  /** Já escalada. `null` é "a gosto". */
  quantidade: number | null;
  unidade: UnidadeIngrediente;
  nome: string;
};

/**
 * A medida caseira de um ingrediente da Bancada: xícara, colher de sopa ou colher de chá, a que
 * ficar mais natural para o volume. Devolve `null` quando o ingrediente deve ficar como está:
 * "a gosto", unidades que não se convertem (un, pitada), unidades que já são caseiras e
 * ingredientes em g sem densidade na tabela.
 */
export function medidaCaseiraDe({ quantidade, unidade, nome }: Entrada): MedidaCaseira | null {
  if (quantidade === null) return null;
  if (unidade !== 'g' && unidade !== 'ml') return null;

  const resultado = converter({ valor: quantidade, unidade, ingrediente: nome });
  if (resultado.tipo !== 'convertido') return null;

  const ml = resultado.xicara * ML_POR_UNIDADE['xícara'];
  const medida = unidadeParaVolume(ml);
  const valor =
    medida === 'xícara'
      ? resultado.xicara
      : medida === 'colher de sopa'
        ? resultado.colherDeSopa
        : resultado.colherDeCha;
  return { valor, unidade: medida };
}
