import { useSQLiteContext } from 'expo-sqlite';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { AppState } from 'react-native';

import { aoEditarLocalmente } from '@/db/edicoes-locais';
import { obterUltimaSincronizacao } from '@/db/sync-repository';
import { useAuth } from '@/features/auth/auth-provider';

import { criarAgendador, ESTADO_INICIAL, type EstadoDaSincronizacao } from './agendador';
import { criarNuvemDoFirestore } from './firestore-nuvem';
import { sincronizar } from './sincronizar';

const Contexto = createContext<EstadoDaSincronizacao | null>(null);

function aoVoltarAoPrimeiroPlano(ouvinte: () => void) {
  const inscricao = AppState.addEventListener('change', (situacao) => {
    if (situacao === 'active') ouvinte();
  });
  return () => inscricao.remove();
}

/** Liga a sincronização enquanto houver uma conta da nuvem; sem ela, não faz nada. */
export function SincronizacaoProvider({ children }: { children: ReactNode }) {
  const db = useSQLiteContext();
  const { usuario, naNuvem } = useAuth();
  const usuarioId = naNuvem ? usuario?.id : undefined;
  const [ativa, setAtiva] = useState<(EstadoDaSincronizacao & { usuarioId: number }) | null>(null);

  useEffect(() => {
    if (usuarioId === undefined) return;
    const nuvem = criarNuvemDoFirestore();
    const agendador = criarAgendador({
      executar: (cancelado) => sincronizar({ db, nuvem, usuarioLocal: usuarioId, cancelado }),
      lerUltima: () => obterUltimaSincronizacao(db, usuarioId),
      aoVoltarAoPrimeiroPlano,
      aoEditar: aoEditarLocalmente,
      aoMudarEstado: (estado) => setAtiva({ ...estado, usuarioId }),
    });
    agendador.iniciar();
    return () => agendador.parar();
  }, [db, usuarioId]);

  // O estado de uma conta nunca aparece em outra.
  const valor =
    usuarioId === undefined
      ? null
      : ativa?.usuarioId === usuarioId
        ? ativa
        : ESTADO_INICIAL;

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}

/** `null` quando não há o que sincronizar. */
export const useSincronizacao = () => useContext(Contexto);
