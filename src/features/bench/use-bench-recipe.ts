import { useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';

import { obterReceita } from '@/db/recipes-repository';
import { useAuth } from '@/features/auth/auth-provider';
import type { Receita } from '@/features/recipes/types';
import { registrarAviso } from '@/lib/log';

export type LeituraDaBancada =
  | { estado: 'carregando' | 'inexistente' | 'lixeira' | 'falha' }
  | { estado: 'pronta'; receita: Receita };

const CARREGANDO: LeituraDaBancada = { estado: 'carregando' };

/** Lê a receita quando a tela ganha foco, para mostrar o que acabou de ser editado. */
export function useBenchRecipe(id: number) {
  const db = useSQLiteContext();
  const { usuarioId } = useAuth();
  const [resultado, setResultado] = useState<{ chave: string; leitura: LeituraDaBancada }>();
  const [tentativa, setTentativa] = useState(0);
  const chave = `${id}:${tentativa}`;

  useFocusEffect(
    useCallback(() => {
      let cancelada = false;
      const guardar = (leitura: LeituraDaBancada) => {
        if (!cancelada) setResultado({ chave, leitura });
      };

      obterReceita(db, usuarioId, id)
        .then((receita) => {
          if (!receita) guardar({ estado: 'inexistente' });
          else if (receita.excluidaEm) guardar({ estado: 'lixeira' });
          else guardar({ estado: 'pronta', receita });
        })
        .catch((erro) => {
          registrarAviso('Não foi possível ler a receita.', erro);
          guardar({ estado: 'falha' });
        });

      return () => {
        cancelada = true;
      };
    }, [db, usuarioId, id, chave]),
  );

  return {
    leitura: resultado?.chave === chave ? resultado.leitura : CARREGANDO,
    tentarDeNovo: () => setTentativa((atual) => atual + 1),
  };
}
