import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, AppState } from 'react-native';

import {
  atualizar,
  criarTimer,
  falarRestante,
  formatarRelogio,
  fracaoDecorrida,
  iniciar,
  pausar,
  reiniciar,
  textoDeFim,
} from './timer';
import { avisarFimDoTempo, cancelarAviso } from './timer-feedback';
import { agendarFim, cancelar, cancelarTudo, pedirPermissao } from './timer-notifications';

const INTERVALO_MS = 250;
/** Se o tempo acabou há mais que isso, a notificação já avisou e o aparelho não toca nem vibra. */
const ATRASO_MAXIMO_MS = 10_000;

type Entrada = {
  /** `null` ou 0 significa "sem timer". */
  duracaoSeg: number | null | undefined;
  titulo: string;
  /** Chamado quando o sistema não deixa notificar. */
  aoNegarPermissao?: () => void;
};

const anunciar = (texto: string) => AccessibilityInfo.announceForAccessibility(texto);

/**
 * Timer de um passo. Um timer por passo: a tela cria este hook com `key` do passo,
 * então trocar de passo começa do zero e cancela o aviso do anterior.
 */
export function useStepTimer({ duracaoSeg, titulo, aoNegarPermissao }: Entrada) {
  const [timer, setTimer] = useState(() => criarTimer(duracaoSeg));
  const versao = useRef(0);
  const aoNegar = useRef(aoNegarPermissao);

  useEffect(() => {
    aoNegar.current = aoNegarPermissao;
  });

  const status = timer?.status;
  const fimEm = timer?.fimEm ?? null;

  // O relógio é recalculado pelo horário, então o intervalo só atualiza a tela.
  useEffect(() => {
    if (status !== 'rodando') return;

    const recalcular = () => setTimer((atual) => (atual ? atualizar(atual, Date.now()) : atual));
    const intervalo = setInterval(recalcular, INTERVALO_MS);
    const assinatura = AppState.addEventListener('change', (estado) => {
      if (estado === 'active') recalcular();
    });

    return () => {
      clearInterval(intervalo);
      assinatura.remove();
    };
  }, [status]);

  useEffect(() => {
    if (status !== 'terminado') return;

    anunciar('Tempo!');
    if (fimEm !== null && Date.now() - fimEm > ATRASO_MAXIMO_MS) return;

    avisarFimDoTempo();
    return cancelarAviso;
  }, [status, fimEm]);

  // Sair do passo, da tela ou do preparo: nada agendado nem vibrando.
  useEffect(
    () => () => {
      void cancelarTudo();
      cancelarAviso();
    },
    [],
  );

  const agendar = async (fim: number, minhaVersao: number) => {
    const permitida = await pedirPermissao();
    if (versao.current !== minhaVersao) return;
    if (!permitida) {
      aoNegar.current?.();
      return;
    }

    const segundos = (fim - Date.now()) / 1000;
    if (segundos <= 0 || !duracaoSeg) return;

    const id = await agendarFim({
      segundos,
      titulo: 'Tempo!',
      corpo: `${titulo}: ${textoDeFim(duracaoSeg)}.`,
    });
    if (versao.current !== minhaVersao) await cancelar(id);
  };

  const comecar = () => {
    if (!timer) return;
    const proximo = iniciar(timer, Date.now());
    if (proximo === timer) return;

    versao.current += 1;
    cancelarAviso();
    setTimer(proximo);
    anunciar(timer.status === 'pausado' ? 'Timer retomado' : 'Timer iniciado');
    if (proximo.fimEm !== null) void agendar(proximo.fimEm, versao.current);
  };

  const parar = () => {
    if (!timer) return;
    versao.current += 1;
    void cancelarTudo();
    cancelarAviso();
    const pausado = pausar(timer, Date.now());
    setTimer(pausado);
    if (pausado.status === 'pausado') {
      anunciar(`Timer pausado. ${falarRestante(pausado.restanteMs)}`);
    }
  };

  const recomecar = () => {
    if (!timer) return;
    versao.current += 1;
    void cancelarTudo();
    cancelarAviso();
    setTimer(reiniciar(timer));
    anunciar('Timer reiniciado');
  };

  if (!timer) {
    return { semTimer: true as const };
  }

  return {
    semTimer: false as const,
    status: timer.status,
    relogio: formatarRelogio(timer.restanteMs),
    restanteFalado: falarRestante(timer.restanteMs),
    fracao: fracaoDecorrida(timer),
    iniciar: comecar,
    pausar: parar,
    reiniciar: recomecar,
  };
}
