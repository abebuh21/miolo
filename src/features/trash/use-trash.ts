import { useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useEffect, useRef, useState } from 'react';

import {
  esvaziarLixeira,
  excluirDefinitivamente,
  limparLixeiraExpirada,
  listarLixeira,
  restaurarDaLixeira,
} from '@/db/recipes-repository';
import { useAuth } from '@/features/auth/auth-provider';
import { aoMudarReceitas, avisarMudancaDeReceitas } from '@/features/recipes/recipes-changes';
import type { ResumoReceita } from '@/features/recipes/types';
import { registrarAviso } from '@/lib/log';

type Leitura = { receitas: ResumoReceita[]; agora: Date };

/** Lê a lixeira ao abrir (apagando antes o que passou de 30 dias) e oferece as três ações. */
export function useTrash() {
  const db = useSQLiteContext();
  const { usuarioId } = useAuth();
  const [leitura, setLeitura] = useState<Leitura | null>(null);
  const [falhou, setFalhou] = useState(false);
  const [ocupado, setOcupado] = useState(false);
  const trabalhando = useRef(false);

  const carregar = useCallback(async () => {
    const agora = new Date();
    await limparLixeiraExpirada(db, agora);
    setLeitura({ receitas: await listarLixeira(db, usuarioId), agora });
    setFalhou(false);
  }, [db, usuarioId]);

  useFocusEffect(
    useCallback(() => {
      let cancelada = false;
      carregar().catch((erro) => {
        registrarAviso('Não foi possível ler a lixeira.', erro);
        if (!cancelada) setFalhou(true);
      });
      return () => {
        cancelada = true;
      };
    }, [carregar]),
  );

  // A sincronização pode mudar a lixeira com a tela aberta.
  useEffect(
    () =>
      aoMudarReceitas(() => {
        carregar().catch((erro) => registrarAviso('Não foi possível ler a lixeira.', erro));
      }),
    [carregar],
  );

  const recarregar = useCallback(() => {
    setFalhou(false);
    setLeitura(null);
    carregar().catch((erro) => {
      registrarAviso('Não foi possível ler a lixeira.', erro);
      setFalhou(true);
    });
  }, [carregar]);

  /** Roda uma ação por vez. Devolve `true` se deu certo. */
  const executar = useCallback(
    async (acao: () => Promise<void>) => {
      if (trabalhando.current) return false;
      trabalhando.current = true;
      setOcupado(true);
      try {
        await acao();
        await carregar();
        avisarMudancaDeReceitas();
        return true;
      } catch (erro) {
        registrarAviso('Não foi possível concluir a ação na lixeira.', erro);
        await carregar().catch(() => {});
        return false;
      } finally {
        trabalhando.current = false;
        setOcupado(false);
      }
    },
    [carregar],
  );

  return {
    receitas: leitura?.receitas ?? [],
    agora: leitura?.agora ?? new Date(),
    carregando: !leitura && !falhou,
    falhou,
    ocupado,
    recarregar,
    restaurar: (id: number) => executar(() => restaurarDaLixeira(db, usuarioId, id)),
    excluir: (id: number) => executar(() => excluirDefinitivamente(db, usuarioId, id)),
    esvaziar: () => executar(async () => void (await esvaziarLixeira(db, usuarioId))),
  };
}
