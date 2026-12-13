import { useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useEffect, useRef, useState } from 'react';

import {
  contarMinhasReceitas,
  listarReceitas,
  removerDeMinhas,
  salvarNativaEmMinhas,
  type FiltroDeReceitas,
} from '@/db/recipes-repository';

import { useAuth } from '@/features/auth/auth-provider';
import { registrarAviso } from '@/lib/log';

import { aoMudarReceitas } from './recipes-changes';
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
  const { usuarioId } = useAuth();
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

      Promise.all([listarReceitas(db, usuarioId, filtro), contarMinhasReceitas(db, usuarioId)])
        .then(([receitas, totalMinhas]) => {
          if (cancelada) return;
          setLeitura({ filtro, receitas, totalMinhas, pedido });
          setFalhou(false);
        })
        .catch((erro) => {
          if (cancelada) return;
          registrarAviso('Não foi possível ler as receitas.', erro);
          setFalhou(true);
        });

      return () => {
        cancelada = true;
      };
    }, [db, usuarioId, aba, categoria, busca, pedido]),
  );

  useEffect(() => aoMudarReceitas(recarregar), [recarregar]);

  // O ref barra o segundo toque na hora; o estado só serve para desabilitar o botão.
  const emAndamento = useRef(new Set<number>());
  const [ocupadas, setOcupadas] = useState<ReadonlySet<number>>(new Set<number>());

  /** Devolve `false` se a receita já tinha uma operação em andamento. */
  const alterar = useCallback(
    async (id: number, gravar: () => Promise<void>) => {
      if (emAndamento.current.has(id)) return false;
      emAndamento.current.add(id);
      setOcupadas(new Set(emAndamento.current));
      try {
        await gravar();
        recarregar();
        return true;
      } finally {
        emAndamento.current.delete(id);
        setOcupadas(new Set(emAndamento.current));
      }
    },
    [recarregar],
  );

  const salvar = useCallback(
    (id: number, salvaEm?: Date) =>
      alterar(id, () => salvarNativaEmMinhas(db, usuarioId, id, salvaEm)),
    [db, usuarioId, alterar],
  );

  const remover = useCallback(
    (id: number) => alterar(id, () => removerDeMinhas(db, usuarioId, id)),
    [db, usuarioId, alterar],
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
    ocupadas,
  };
}
