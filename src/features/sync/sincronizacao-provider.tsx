import { useSQLiteContext } from 'expo-sqlite';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { AppState } from 'react-native';

import { aoEditarLocalmente } from '@/db/edicoes-locais';
import { obterUltimaSincronizacao } from '@/db/sync-repository';
import { useAuth } from '@/features/auth/auth-provider';
import { registrarAviso } from '@/lib/log';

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
  const { usuario, naNuvem, sair } = useAuth();
  // `sair` muda a cada mudança de sessão e não pode reiniciar o agendador.
  const sairRef = useRef(sair);
  useEffect(() => {
    sairRef.current = sair;
  }, [sair]);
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
      // Sair mantém as receitas no aparelho e leva ao login.
      aoEncerrarSessao: () => {
        sairRef
          .current()
          .catch((erro) => registrarAviso('Não foi possível encerrar a sessão.', erro));
      },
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
