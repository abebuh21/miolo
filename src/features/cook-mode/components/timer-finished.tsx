import { Bell, RotateCcw, Smartphone } from 'lucide-react-native';
import { useEffect } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { colors, fontFamily, spacing } from '@/theme';

type TimerFinishedProps = {
  nomeDoPasso: string;
  mensagem: string;
  onReiniciar: () => void;
};

/** Estado "Tempo!" do passo (Figma C4). */
export function TimerFinished({ nomeDoPasso, mensagem, onReiniciar }: TimerFinishedProps) {
  const reduzir = useReducedMotion();
  const pulso = useSharedValue(0);

  useEffect(() => {
    if (reduzir) return;
    pulso.value = withRepeat(withTiming(1, { duration: 1100 }), -1, true);
    return () => cancelAnimation(pulso);
  }, [reduzir, pulso]);

  const externo = useAnimatedStyle(() => ({ transform: [{ scale: 1 + pulso.value * 0.07 }] }));
  const medio = useAnimatedStyle(() => ({ transform: [{ scale: 1 + pulso.value * 0.04 }] }));

  return (
    <View style={styles.card} accessibilityLiveRegion="assertive">
      <ScrollView contentContainerStyle={styles.conteudo} showsVerticalScrollIndicator={false}>
        <Text style={styles.nome}>{nomeDoPasso}</Text>
        <View style={styles.halo} aria-hidden>
          <Animated.View style={[styles.anel, styles.anelExterno, externo]} />
          <Animated.View style={[styles.anel, styles.anelMedio, medio]} />
          <View style={styles.sino}>
            <Bell size={56} strokeWidth={2.5} color={colors.papel} />
          </View>
        </View>
        <Text role="heading" style={styles.titulo}>
          Tempo!
        </Text>
        <Text style={styles.mensagem}>{mensagem}</Text>
        <View style={styles.selo}>
          <Smartphone size={16} strokeWidth={2.5} color={colors.chocolate} aria-hidden />
          <Text style={styles.seloTexto}>Som e vibração acionados</Text>
        </View>
        <Pressable
          role="button"
          accessibilityLabel="Reiniciar timer"
          onPress={onReiniciar}
          style={({ pressed }) => [styles.botao, pressed && styles.pressionado]}>
          <RotateCcw size={22} strokeWidth={2.75} color={colors.morangoEscuro} aria-hidden />
          <Text style={styles.botaoTexto}>Reiniciar timer</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const HALO = 176;

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.morangoClaro,
    borderRadius: 28,
    overflow: 'hidden',
  },
  conteudo: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.lg,
    padding: spacing.xl,
  },
  nome: {
    fontFamily: fontFamily.title,
    fontSize: 18,
    lineHeight: 24,
    letterSpacing: 0.8,
    textAlign: 'center',
    color: colors.morangoEscuro,
  },
  halo: {
    width: HALO,
    height: HALO,
    alignItems: 'center',
    justifyContent: 'center',
  },
  anel: {
    position: 'absolute',
    borderWidth: 3,
    borderColor: colors.morango,
  },
  anelExterno: {
    width: HALO,
    height: HALO,
    borderRadius: HALO / 2,
    opacity: 0.35,
  },
  anelMedio: {
    width: 144,
    height: 144,
    borderRadius: 72,
    opacity: 0.6,
  },
  sino: {
    width: 104,
    height: 104,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.morango,
    borderRadius: 52,
  },
  titulo: {
    fontFamily: fontFamily.title,
    fontSize: 48,
    lineHeight: 56,
    textAlign: 'center',
    color: colors.morangoDoce,
  },
  mensagem: {
    maxWidth: 287,
    fontFamily: fontFamily.bodySemiBold,
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
    color: colors.chocolate,
  },
  selo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    backgroundColor: `${colors.papel}80`,
    borderRadius: 17,
  },
  seloTexto: {
    fontFamily: fontFamily.bodyExtraBold,
    fontSize: 14,
    lineHeight: 22,
    color: colors.chocolate,
  },
  botao: {
    minHeight: 48,
    alignSelf: 'center',
    width: '100%',
    maxWidth: 280,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderWidth: 2,
    borderColor: colors.morangoEscuro,
    borderRadius: 24,
  },
  botaoTexto: {
    fontFamily: fontFamily.bodyExtraBold,
    fontSize: 19,
    lineHeight: 26,
    color: colors.morangoEscuro,
  },
  pressionado: {
    opacity: 0.7,
  },
});
