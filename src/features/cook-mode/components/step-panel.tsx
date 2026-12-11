import type { ComponentRef, Ref } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import type { Passo } from '@/features/recipes/types';
import { colors, fontFamily, spacing } from '@/theme';

import { mensagemDeFim } from '../timer';
import { useStepTimer } from '../use-step-timer';
import { StepCard } from './step-card';
import { TimerControls } from './timer-controls';
import { TimerFinished } from './timer-finished';
import { TimerRing } from './timer-ring';

const AVISO_SEM_NOTIFICACAO =
  'Notificações desligadas: você não será avisado com o app em segundo plano.';

type StepPanelProps = {
  passo: Passo;
  numero: number;
  tituloRef: Ref<ComponentRef<typeof Text>>;
  /** Mostra o aviso de notificações desligadas abaixo dos controles. */
  avisarSemNotificacao: boolean;
  aoNegarPermissao: () => void;
};

/** O card do passo com o timer. Use com `key` do passo: cada passo tem o seu timer. */
export function StepPanel({
  passo,
  numero,
  tituloRef,
  avisarSemNotificacao,
  aoNegarPermissao,
}: StepPanelProps) {
  const timer = useStepTimer({
    duracaoSeg: passo.duracaoSeg,
    titulo: passo.titulo,
    aoNegarPermissao,
  });

  if (!timer.semTimer && timer.status === 'terminado' && passo.duracaoSeg) {
    return (
      <TimerFinished
        nomeDoPasso={passo.titulo}
        mensagem={mensagemDeFim(passo.duracaoSeg)}
        onReiniciar={timer.reiniciar}
      />
    );
  }

  return (
    <StepCard ref={tituloRef} passo={passo} numero={numero}>
      {timer.semTimer ? (
        <Text style={styles.semTimer}>Sem timer neste passo</Text>
      ) : (
        <View style={styles.timer}>
          <TimerRing
            relogio={timer.relogio}
            fracao={timer.fracao}
            pausado={timer.status === 'pausado'}
            restanteFalado={timer.restanteFalado}
          />
          <TimerControls
            status={timer.status}
            onIniciar={timer.iniciar}
            onPausar={timer.pausar}
            onReiniciar={timer.reiniciar}
            aviso={avisarSemNotificacao ? AVISO_SEM_NOTIFICACAO : null}
          />
        </View>
      )}
    </StepCard>
  );
}

const styles = StyleSheet.create({
  timer: {
    alignItems: 'center',
    gap: spacing.lg,
    paddingTop: spacing.sm,
  },
  semTimer: {
    fontFamily: fontFamily.bodySemiBold,
    fontSize: 14,
    lineHeight: 20,
    color: colors.textoSuave,
  },
});
