import { useMemo, useState } from 'react';

import type { UnidadeDeMedida } from '@/features/measures/units';

import { calcularVista } from './calculate';
import { unidadeUsualDoIngrediente } from './default-unit';

/** Onde o conversor começa. Nada é lembrado entre as aberturas do app. */
export const PADRAO_DO_CONVERSOR = {
  ingrediente: 'Óleo vegetal',
  valor: '100',
  unidade: 'ml' as UnidadeDeMedida,
};

type Opcoes = {
  ingredienteInicial?: string;
  valorInicial?: string;
  unidadeInicial?: UnidadeDeMedida;
};

/** O estado do conversor: ingrediente, valor digitado, unidade e o que a tela mostra. */
export function useConversor({
  ingredienteInicial = PADRAO_DO_CONVERSOR.ingrediente,
  valorInicial = PADRAO_DO_CONVERSOR.valor,
  unidadeInicial = PADRAO_DO_CONVERSOR.unidade,
}: Opcoes = {}) {
  const [ingrediente, setIngrediente] = useState(ingredienteInicial);
  const [texto, setTexto] = useState(valorInicial);
  const [unidade, setUnidade] = useState<UnidadeDeMedida>(unidadeInicial);

  const vista = useMemo(
    () => calcularVista({ texto, unidade, ingrediente }),
    [texto, unidade, ingrediente],
  );

  /** Troca o ingrediente e põe a unidade em que ele costuma ser medido: ml para líquido, g para o resto. */
  const escolherIngrediente = (nome: string) => {
    setIngrediente(nome);
    setUnidade(unidadeUsualDoIngrediente(nome));
  };

  return { ingrediente, setIngrediente, escolherIngrediente, texto, setTexto, unidade, setUnidade, vista };
}
