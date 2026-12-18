import {
  iniciarTimerDoPasso,
  pausarTimerDoPasso,
  reiniciarTimerDoPasso,
} from './active-prep';
import { falarRestante, formatarRelogio, fracaoDecorrida } from './timer';
import { useRelogioDoPasso } from './use-active-prep';

/**
 * Timer do passo atual do preparo em andamento. A lógica (horário de término, aviso agendado,
 * alarme) mora em `active-prep.ts`, para continuar com a tela fechada.
 */
export function useStepTimer() {
  const timer = useRelogioDoPasso();

  if (!timer) {
    return { semTimer: true as const };
  }

  return {
    semTimer: false as const,
    status: timer.status,
    relogio: formatarRelogio(timer.restanteMs),
    restanteFalado: falarRestante(timer.restanteMs),
    fracao: fracaoDecorrida(timer),
    iniciar: iniciarTimerDoPasso,
    pausar: pausarTimerDoPasso,
    reiniciar: reiniciarTimerDoPasso,
  };
}
