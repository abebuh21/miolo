import { useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';

import {
  contarMinhasReceitas,
  listarReceitas,
  removerDeMinhas,
  salvarNativaEmMinhas,
  type FiltroDeReceitas,
} from '@/db/recipes-repository';

import type { ResumoReceita } from './types';

type Leitura = {
  filtro: FiltroDeReceitas;
  receitas: ResumoReceita[];
  totalMinhas: number;
  pedido: number;
};

/**
 * Lê as receitas do banco quando o filtro muda, quando a tela ganha foco e depois de
 * salvar ou remover.
 */
export function useRecipes({ aba, categoria, busca }: FiltroDeReceitas) {
  const db = useSQLiteContext();
  const [leitura, setLeitura] = useState<Leitura | null>(null);
  const [falhou, setFalhou] = useState(false);
  const [pedido, setPedido] = useState(0);

  const recarregar = useCallback(() => {
    setFalhou(false);
    setPedido((atual) => atual + 1);
  }, []);

  useFocusEffect(
    useCallback(() => {
      // Uma leitura antiga pode terminar depois da nova; o cancelamento impede
      // que o resultado de uma busca velha apareça por cima do atual.
      let cancelada = false;
      const filtro = { aba, categoria, busca };

      Promise.all([listarReceitas(db, filtro), contarMinhasReceitas(db)])
        .then(([receitas, totalMinhas]) => {
          if (cancelada) return;
          setLeitura({ filtro, receitas, totalMinhas, pedido });
          setFalhou(false);
        })
        .catch((erro) => {
          if (cancelada) return;
          console.warn('Não foi possível ler as receitas.', erro);
          setFalhou(true);
        });

      return () => {
        cancelada = true;
      };
    }, [db, aba, categoria, busca, pedido]),
  );

  const salvar = useCallback(
    async (id: number) => {
      await salvarNativaEmMinhas(db, id);
      recarregar();
    },
    [db, recarregar],
  );

  const remover = useCallback(
    async (id: number) => {
      await removerDeMinhas(db, id);
      recarregar();
    },
    [db, recarregar],
  );

  // O que já foi lido de outra aba não serve para esta.
  const atual = leitura?.filtro.aba === aba ? leitura : null;

  return {
    receitas: atual?.receitas ?? [],
    /** Filtro que gerou `receitas`. Pode estar um passo atrás do que foi digitado. */
    filtroLido: atual?.filtro,
    totalMinhas: leitura?.totalMinhas,
    carregando: !atual && !falhou,
    falhou,
    recarregar,
    salvar,
    remover,
  };
}
