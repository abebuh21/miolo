import { useState } from 'react';

import { formatarMultiplicador } from '@/features/calculator/format-quantity';
import { fatorDeEscala } from '@/features/calculator/scale';

import {
  aumentarQuantidade,
  diminuirQuantidade,
  limitarQuantidade,
  quantidadeInicial,
} from './desired-quantity';

/** Quantidade desejada de uma receita. Não é gravada no banco. */
export function useScale(base: number, parametro?: string) {
  const [estado, setEstado] = useState(() => ({
    parametro,
    desejada: quantidadeInicial(parametro, base),
  }));

  // Um parâmetro novo na rota, com a tela já aberta, vale como uma nova escolha.
  if (estado.parametro !== parametro) {
    setEstado({
      parametro,
      desejada: parametro === undefined ? estado.desejada : quantidadeInicial(parametro, base),
    });
  }

  const mudar = (calcular: (atual: number) => number) =>
    setEstado((anterior) => ({ ...anterior, desejada: calcular(anterior.desejada) }));

  const fator = fatorDeEscala(estado.desejada, base);

  return {
    desejada: estado.desejada,
    fator,
    multiplicador: formatarMultiplicador(fator),
    naBase: estado.desejada === base,
    aumentar: () => mudar(aumentarQuantidade),
    diminuir: () => mudar(diminuirQuantidade),
    definir: (valor: number) => {
      if (Number.isFinite(valor)) mudar(() => limitarQuantidade(valor));
    },
    voltarParaBase: () => mudar(() => base),
  };
}
