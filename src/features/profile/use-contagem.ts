import { useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';

import { contarDoUsuario, type ContagemDoUsuario } from '@/db/recipes-repository';
import { useAuth } from '@/features/auth/auth-provider';
import { registrarAviso } from '@/lib/log';

/** Números do perfil, relidos sempre que a tela ganha foco (a lixeira muda por outra tela). */
export function useContagem() {
  const db = useSQLiteContext();
  const { usuarioId } = useAuth();
  const [contagem, setContagem] = useState<ContagemDoUsuario | null>(null);
  const [falhou, setFalhou] = useState(false);

  useFocusEffect(
    useCallback(() => {
      let cancelada = false;
      contarDoUsuario(db, usuarioId)
        .then((valor) => {
          if (cancelada) return;
          setContagem(valor);
          setFalhou(false);
        })
        .catch((erro) => {
          registrarAviso('Não foi possível contar as receitas.', erro);
          if (!cancelada) setFalhou(true);
        });
      return () => {
        cancelada = true;
      };
    }, [db, usuarioId]),
  );

  return { contagem, falhou };
}
