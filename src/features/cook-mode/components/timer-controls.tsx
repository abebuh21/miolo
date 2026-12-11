import { Pause, Play, RotateCcw } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, typography } from '@/theme';

import type { StatusDoTimer } from '../timer';

type TimerControlsProps = {
  status: StatusDoTimer;
  onIniciar: () => void;
  onPausar: () => void;
  onReiniciar: () => void;
  /** Aviso discreto, quando as notificações estão desligadas. */
  aviso?: string | null;
};

export function TimerControls({
  status,
  onIniciar,
  onPausar,
  onReiniciar,
  aviso,
}: TimerControlsProps) {
  const rodando = status === 'rodando';
  const intocado = status === 'parado';

  return (
    <View style={styles.coluna}>
      <View style={styles.linha}>
        <Pressable
          role="button"
          accessibilityLabel="Reiniciar timer"
          accessibilityState={{ disabled: intocado }}
          disabled={intocado}
          onPress={onReiniciar}
          style={({ pressed }) => [
            styles.reiniciar,
            intocado && styles.desligado,
            pressed && styles.pressionado,
          ]}>
          <RotateCcw size={26} strokeWidth={2.75} color={colors.chocolate} aria-hidden />
        </Pressable>
        <Pressable
          role="button"
          accessibilityLabel={
            rodando ? 'Pausar timer' : status === 'pausado' ? 'Retomar timer' : 'Iniciar timer'
          }
          onPress={rodando ? onPausar : onIniciar}
          style={({ pressed }) => [styles.principal, pressed && styles.pressionado]}>
          {rodando ? (
            <Pause size={40} strokeWidth={2.75} color={colors.papel} fill={colors.papel} aria-hidden />
          ) : (
            <Play size={40} strokeWidth={2.75} color={colors.papel} fill={colors.papel} aria-hidden />
          )}
        </Pressable>
      </View>
      {aviso ? (
        <Text role="alert" style={styles.aviso}>
          {aviso}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  coluna: {
    alignItems: 'center',
    gap: 12,
  },
  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  reiniciar: {
    width: 64,
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.miolo,
    borderRadius: 32,
  },
  principal: {
    width: 88,
    height: 88,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.morango,
    borderRadius: 44,
  },
  desligado: {
    opacity: 0.5,
  },
  pressionado: {
    opacity: 0.75,
  },
  aviso: {
    ...typography.fieldHint,
    textAlign: 'center',
    color: colors.textoSuave,
  },
});
