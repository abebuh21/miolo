import { useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useEffect, useState } from 'react';

import { contarDoUsuario, type ContagemDoUsuario } from '@/db/recipes-repository';
import { useAuth } from '@/features/auth/auth-provider';
import { aoMudarReceitas } from '@/features/recipes/recipes-changes';
import { registrarAviso } from '@/lib/log';

/** Números do perfil, relidos sempre que a tela ganha foco (a lixeira muda por outra tela). */
export function useContagem() {
  const db = useSQLiteContext();
  const { usuarioId } = useAuth();
  const [contagem, setContagem] = useState<ContagemDoUsuario | null>(null);
  const [falhou, setFalhou] = useState(false);

  /** Lê de novo; devolve como descartar o resultado. */
  const ler = useCallback(() => {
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
  }, [db, usuarioId]);

  useFocusEffect(ler);

  // A sincronização pode mudar os números com a tela aberta.
  useEffect(() => aoMudarReceitas(() => void ler()), [ler]);

  return { contagem, falhou };
}
