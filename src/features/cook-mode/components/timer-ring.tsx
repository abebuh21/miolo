import { memo, useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Path } from 'react-native-svg';

import { colors, fontFamily } from '@/theme';

const TAMANHO = 255;
const TRACO = 30;
const RAIO = (TAMANHO - TRACO) / 2;
const CENTRO = TAMANHO / 2;
const LARGURA_DO_RELOGIO = 190;

/** Arco que sai do topo e segue no sentido horário. */
function arco(fracao: number): string {
  const angulo = fracao * 2 * Math.PI;
  const x = CENTRO + RAIO * Math.sin(angulo);
  const y = CENTRO - RAIO * Math.cos(angulo);
  return `M${CENTRO} ${CENTRO - RAIO}A${RAIO} ${RAIO} 0 ${fracao > 0.5 ? 1 : 0} 1 ${x.toFixed(3)} ${y.toFixed(3)}`;
}

function ponta(fracao: number) {
  const angulo = fracao * 2 * Math.PI;
  return { cx: CENTRO + RAIO * Math.sin(angulo), cy: CENTRO - RAIO * Math.cos(angulo) };
}

/** Camada fixa com o trilho rosa. Não se redesenha a cada tique. */
const Fundo = memo(function Fundo() {
  return (
    <Svg
      width={TAMANHO}
      height={TAMANHO}
      viewBox={`0 0 ${TAMANHO} ${TAMANHO}`}
      style={StyleSheet.absoluteFill}
      aria-hidden>
      <Circle
        cx={CENTRO}
        cy={CENTRO}
        r={RAIO}
        stroke={colors.morangoClaro}
        strokeWidth={TRACO}
        fill="none"
      />
    </Svg>
  );
});

/** Ponta redonda de partida, no topo. Fica parada enquanto o arco cresce. */
const Partida = memo(function Partida() {
  return (
    <Svg
      width={TAMANHO}
      height={TAMANHO}
      viewBox={`0 0 ${TAMANHO} ${TAMANHO}`}
      style={StyleSheet.absoluteFill}
      aria-hidden>
      <Circle cx={CENTRO} cy={CENTRO - RAIO} r={TRACO / 2} fill={colors.morango} />
    </Svg>
  );
});

type TimerRingProps = {
  relogio: string;
  /** Tempo que já passou, de 0 a 1. */
  fracao: number;
  pausado: boolean;
  restanteFalado: string;
};

export function TimerRing({ relogio, fracao, pausado, restanteFalado }: TimerRingProps) {
  const reduzir = useReducedMotion();
  const brilho = useSharedValue(1);

  useEffect(() => {
    if (pausado && !reduzir) {
      brilho.value = withRepeat(
        withSequence(withTiming(0.45, { duration: 700 }), withTiming(1, { duration: 700 })),
        -1,
      );
      return () => cancelAnimation(brilho);
    }
    brilho.value = 1;
  }, [pausado, reduzir, brilho]);

  const estiloDoRelogio = useAnimatedStyle(() => ({ opacity: brilho.value }));

  return (
    <View role="timer" accessible accessibilityLabel={restanteFalado} style={styles.anel}>
      <Fundo />
      {fracao > 0.001 && fracao < 0.999 && <Partida />}
      <Svg
        width={TAMANHO}
        height={TAMANHO}
        viewBox={`0 0 ${TAMANHO} ${TAMANHO}`}
        style={StyleSheet.absoluteFill}
        aria-hidden>
        {fracao >= 0.999 ? (
          <Circle
            cx={CENTRO}
            cy={CENTRO}
            r={RAIO}
            stroke={colors.morango}
            strokeWidth={TRACO}
            fill="none"
          />
        ) : fracao > 0.001 ? (
          <>
            <Path d={arco(fracao)} stroke={colors.morango} strokeWidth={TRACO} fill="none" />
            <Circle {...ponta(fracao)} r={TRACO / 2} fill={colors.morango} />
          </>
        ) : null}
      </Svg>
      <Animated.View style={[styles.centro, estiloDoRelogio]} aria-hidden>
        <Text
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.5}
          style={styles.relogio}>
          {relogio}
        </Text>
        <Text style={styles.legenda}>restantes</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  anel: {
    width: TAMANHO,
    height: TAMANHO,
    alignSelf: 'center',
  },
  centro: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  relogio: {
    width: LARGURA_DO_RELOGIO,
    fontFamily: fontFamily.title,
    fontSize: 56,
    lineHeight: 64,
    letterSpacing: -1,
    textAlign: 'center',
    color: colors.chocolate,
  },
  legenda: {
    fontFamily: fontFamily.bodyBold,
    fontSize: 14,
    lineHeight: 20,
    color: colors.textoSuave,
  },
});
