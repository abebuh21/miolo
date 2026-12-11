import type { Ingrediente, UnidadeIngrediente } from '@/features/recipes/types';

import { fatorDeEscala } from './scale';

export type UnidadeDisponivel = UnidadeIngrediente | 'kg' | 'L';

/** Quanto cada unidade vale na unidade em que o ingrediente é guardado. */
const FAMILIAS: Partial<Record<UnidadeIngrediente, Partial<Record<UnidadeDisponivel, number>>>> = {
  g: { g: 1, kg: 1000 },
  ml: { ml: 1, L: 1000 },
};

/** Unidades em que dá para informar o que se tem. Só g/kg e ml/L se convertem. */
export function unidadesCompativeis(unidade: UnidadeIngrediente): UnidadeDisponivel[] {
  const familia = FAMILIAS[unidade];
  return familia ? (Object.keys(familia) as UnidadeDisponivel[]) : [unidade];
}

const NOMES: Record<UnidadeIngrediente, string> = {
  g: 'gramas',
  ml: 'mililitros',
  un: 'unidades',
  xícara: 'xícaras',
  'colher de sopa': 'colheres de sopa',
  'colher de chá': 'colheres de chá',
  pitada: 'pitadas',
};

/** Limites do seletor de rendimento da Bancada. */
export const RENDIMENTO_MINIMO = 1;
export const RENDIMENTO_MAXIMO = 999;

/** Rendimentos medidos em peso ou volume não se contam: meio quilo é uma resposta válida. */
const NAO_CONTAVEL = /^(g|kg|ml|l|gramas?|quilos?|litros?|x[íi]caras?)(\s|$)/i;

export type ErroDoReverso =
  | 'NAO_ESCALA'
  | 'SEM_QUANTIDADE'
  | 'DISPONIVEL_INVALIDO'
  | 'RENDIMENTO_BASE_INVALIDO'
  | 'UNIDADE_INCOMPATIVEL';

export type ResultadoDoReverso =
  | { ok: false; codigo: ErroDoReverso; mensagem: string }
  | {
      ok: true;
      fator: number;
      /** Exato, sem arredondar. */
      rendimento: number;
      /** Quantos itens inteiros dá para fazer. `null` se não for contável ou der menos de 1. */
      rendimentoInteiro: number | null;
      /** Parte do ingrediente usada ao fazer o rendimento inteiro, de 0 a 1. */
      aproveitamento: number | null;
      /** Preenchido quando o rendimento não cabe na Bancada e não deve ser aplicado. */
      aviso: 'abaixoDoMinimo' | 'acimaDoMaximo' | null;
    };

type EntradaDoReverso = {
  ingrediente: Pick<Ingrediente, 'quantidade' | 'unidade' | 'escala'>;
  disponivel: number;
  unidadeDisponivel: UnidadeDisponivel;
  rendimentoBase: number;
  /** Texto do rendimento ("pães"). Sem ele, o rendimento é tratado como contável. */
  rendimentoUnidade?: string;
};

/** Compensa erros de ponto flutuante, para 5,9999999 contar como 6. */
const FOLGA = 1e-9;

const erro = (codigo: ErroDoReverso, mensagem: string): ResultadoDoReverso => ({
  ok: false,
  codigo,
  mensagem,
});

/** RF07 e RN02: F = disponível / quantidade base do ingrediente. */
export function calcularReverso({
  ingrediente,
  disponivel,
  unidadeDisponivel,
  rendimentoBase,
  rendimentoUnidade = '',
}: EntradaDoReverso): ResultadoDoReverso {
  const { quantidade, unidade, escala } = ingrediente;

  if (!escala) {
    return erro('NAO_ESCALA', 'Esse ingrediente não muda com o rendimento. Escolha outro.');
  }
  if (quantidade === null || !(quantidade > 0)) {
    return erro('SEM_QUANTIDADE', 'Esse ingrediente é "a gosto". Escolha um com quantidade.');
  }
  if (!(rendimentoBase > 0)) {
    return erro('RENDIMENTO_BASE_INVALIDO', 'A receita está sem rendimento. Edite a receita.');
  }

  const multiplo = unidadeDisponivel === unidade ? 1 : FAMILIAS[unidade]?.[unidadeDisponivel];
  if (multiplo === undefined) {
    return erro(
      'UNIDADE_INCOMPATIVEL',
      `Esse ingrediente é medido em ${NOMES[unidade]}, escolha ${unidadesCompativeis(unidade).join(' ou ')}.`,
    );
  }
  if (!(disponivel > 0) || !Number.isFinite(disponivel)) {
    return erro('DISPONIVEL_INVALIDO', 'Informe uma quantidade maior que zero.');
  }

  const fator = fatorDeEscala(disponivel * multiplo, quantidade);
  const rendimento = fator * rendimentoBase;
  const contavel = !NAO_CONTAVEL.test(rendimentoUnidade.trim());
  const rendimentoInteiro =
    contavel && rendimento >= RENDIMENTO_MINIMO - FOLGA ? Math.floor(rendimento + FOLGA) : null;

  return {
    ok: true,
    fator,
    rendimento,
    rendimentoInteiro,
    aproveitamento:
      rendimentoInteiro === null ? null : Math.min(1, rendimentoInteiro / rendimento),
    aviso:
      rendimento < RENDIMENTO_MINIMO - FOLGA
        ? 'abaixoDoMinimo'
        : rendimento > RENDIMENTO_MAXIMO + FOLGA
          ? 'acimaDoMaximo'
          : null,
  };
}
