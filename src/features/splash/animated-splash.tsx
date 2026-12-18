import { useEffect, useRef, useState } from 'react';
import { Platform, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { colors, fontFamily } from '@/theme';

import { Faisca } from './art/faisca';
import {
  MASCOTE_ALTURA,
  MASCOTE_LARGURA,
  MascoteBase,
  OlhoDireitoAberto,
  OlhoDireitoPiscando,
} from './art/mascote';
import { LETRAS_DO_NOME, LetraDoNome, NOME_ALTURA, NOME_LARGURA } from './art/nome-miolo';
import { Utensilios } from './art/utensilios';
import { duracaoMinima, esperaAteSair } from './splash-timing';

/** Medidas do quadro do Figma (A1 Splash). Tudo é posicionado nele e o quadro fica centralizado. */
const QUADRO = { largura: 390, altura: 844 };
const MASCOTE = { x: 70, y: 235 };
const NOME = { x: 56, y: 530, topoDoDesenho: 16.3 };
const LEMA_Y = 611.75;
const FAISCAS = [
  { x: 52, y: 250, giro: -40 },
  { x: 318, y: 238, giro: 40 },
  { x: 296, y: 430, giro: -40 },
  { x: 70, y: 410, giro: 40 },
];
const TAMANHO_DA_FAISCA = 34;

/**
 * Largura do mascote na splash nativa (`app.json`). A animada começa com o mascote
 * exatamente assim, no centro da tela, para não haver salto na troca.
 */
const LARGURA_NATIVA = Platform.OS === 'android' ? 160 : 200;
const ESCALA_INICIAL = LARGURA_NATIVA / MASCOTE_LARGURA;
const SOBE_DO_CENTRO = QUADRO.altura / 2 - (MASCOTE.y + MASCOTE_ALTURA / 2);

/**
 * Coreografia, em ms desde a abertura. Tudo entra em movimento contínuo, com molas:
 * o mascote sobe, as letras do nome pulam uma a uma,
 * as faíscas brilham, o mascote dá um pulinho e pisca, e o lema aparece.
 */
const ENTRADA = {
  mascote: 150,
  primeiraLetra: 800,
  entreLetras: 85,
  primeiraFaisca: 1450,
  entreFaiscas: 110,
  lema: 1500,
  piscadinha: 1750,
};
const MOLA_DO_MASCOTE = { damping: 13, stiffness: 110, mass: 1 };
const SUAVE = Easing.out(Easing.cubic);
const SAIDA_MS = 300;

type AnimatedSplashProps = {
  /** Fontes e banco prontos. */
  pronto: boolean;
  /** O lema usa a fonte Baloo 2, então só aparece depois que ela carregou (ou falhou). */
  fontesResolvidas: boolean;
  /** Chamado quando a splash terminou de sumir. */
  onTerminar: () => void;
  /** Chamado quando o primeiro quadro está desenhado: aí a splash nativa pode sair. */
  onDesenhada: () => void;
};

export function AnimatedSplash({
  pronto,
  fontesResolvidas,
  onTerminar,
  onDesenhada,
}: AnimatedSplashProps) {
  const reduzir = useReducedMotion();
  const { width, height } = useWindowDimensions();
  const [inicio] = useState(() => Date.now());
  const saindo = useRef(false);
  const desenhada = useRef(false);
  const avisarDesenhada = useRef(onDesenhada);
  useEffect(() => {
    avisarDesenhada.current = onDesenhada;
  }, [onDesenhada]);

  const entrada = useSharedValue(reduzir ? 0 : 1);
  const saida = useSharedValue(1);
  const utensilios = useSharedValue(reduzir ? 1 : 0);
  const mascoteY = useSharedValue(reduzir ? 0 : SOBE_DO_CENTRO);
  const mascoteEscala = useSharedValue(reduzir ? 1 : ESCALA_INICIAL);
  const pulo = useSharedValue(0);
  const olhoAberto = useSharedValue(1);
  const olhoPiscando = useSharedValue(0);

  // A splash nativa só sai depois que a animação foi disparada e o quadro inicial foi pintado.
  // Se o JS estiver ocupado na abertura, a nativa (igual ao quadro inicial) segue na tela em vez
  // de aparecer uma animada parada no centro. O tempo limite evita que ela fique para sempre.
  useEffect(() => {
    const liberar = () => {
      if (desenhada.current) return;
      desenhada.current = true;
      avisarDesenhada.current();
    };
    let quadro = requestAnimationFrame(() => {
      quadro = requestAnimationFrame(liberar);
    });
    const limite = setTimeout(liberar, 1500);
    return () => {
      cancelAnimationFrame(quadro);
      clearTimeout(limite);
    };
  }, []);

  useEffect(() => {
    if (reduzir) {
      entrada.value = withTiming(1, { duration: 250 });
      return;
    }

    utensilios.value = withTiming(1, { duration: 700, easing: SUAVE });

    mascoteY.value = withDelay(ENTRADA.mascote, withSpring(0, MOLA_DO_MASCOTE));
    mascoteEscala.value = withDelay(ENTRADA.mascote, withSpring(1, MOLA_DO_MASCOTE));

    pulo.value = withDelay(
      ENTRADA.piscadinha,
      withSequence(
        withTiming(-12, { duration: 130, easing: Easing.out(Easing.quad) }),
        withSpring(0, { damping: 8, stiffness: 220, mass: 1 }),
      ),
    );
    olhoAberto.value = withDelay(
      ENTRADA.piscadinha,
      withSequence(
        withTiming(0, { duration: 70 }),
        withDelay(420, withTiming(1, { duration: 90 })),
      ),
    );
    olhoPiscando.value = withDelay(
      ENTRADA.piscadinha,
      withSequence(
        withTiming(1, { duration: 70 }),
        withDelay(420, withTiming(0, { duration: 90 })),
      ),
    );
  }, [reduzir, entrada, utensilios, mascoteY, mascoteEscala, pulo, olhoAberto, olhoPiscando]);

  const minimo = duracaoMinima(reduzir);

  useEffect(() => {
    const agora = Date.now();
    const espera = esperaAteSair({ inicio, pronto: pronto ? agora : null, minimo, agora });
    const id = setTimeout(() => {
      if (saindo.current) return;
      saindo.current = true;
      saida.value = withTiming(0, { duration: SAIDA_MS }, (terminou) => {
        'worklet';
        if (terminou) scheduleOnRN(onTerminar);
      });
    }, espera);
    return () => clearTimeout(id);
  }, [pronto, inicio, minimo, saida, onTerminar]);

  const estiloDaRaiz = useAnimatedStyle(() => ({ opacity: saida.value }));
  const estiloDaEntrada = useAnimatedStyle(() => ({ opacity: entrada.value }));
  const estiloDosUtensilios = useAnimatedStyle(() => ({ opacity: utensilios.value }));
  const estiloDoMascote = useAnimatedStyle(() => ({
    transform: [{ translateY: mascoteY.value + pulo.value }, { scale: mascoteEscala.value }],
  }));
  const estiloDoOlhoAberto = useAnimatedStyle(() => ({ opacity: olhoAberto.value }));
  const estiloDoOlhoPiscando = useAnimatedStyle(() => ({ opacity: olhoPiscando.value }));

  return (
    <Animated.View
      accessible
      accessibilityRole="image"
      accessibilityLabel="Miolo, carregando"
      style={[styles.raiz, estiloDaRaiz]}>
      <Animated.View style={[StyleSheet.absoluteFill, estiloDaEntrada]}>
        <Animated.View style={[StyleSheet.absoluteFill, estiloDosUtensilios]}>
          <Utensilios />
        </Animated.View>

        <View
          style={[
            styles.quadro,
            { left: (width - QUADRO.largura) / 2, top: (height - QUADRO.altura) / 2 },
          ]}>
          <Animated.View
            style={[
              styles.camada,
              { left: MASCOTE.x, top: MASCOTE.y, width: MASCOTE_LARGURA, height: MASCOTE_ALTURA },
              estiloDoMascote,
            ]}>
            <MascoteBase />
            <Animated.View style={[StyleSheet.absoluteFill, estiloDoOlhoAberto]}>
              <OlhoDireitoAberto />
            </Animated.View>
            <Animated.View style={[StyleSheet.absoluteFill, estiloDoOlhoPiscando]}>
              <OlhoDireitoPiscando />
            </Animated.View>
          </Animated.View>

          {FAISCAS.map((faisca, i) => (
            <FaiscaAnimada
              key={`${faisca.x}-${faisca.y}`}
              x={faisca.x}
              y={faisca.y}
              giro={faisca.giro}
              atraso={ENTRADA.primeiraFaisca + i * ENTRADA.entreFaiscas}
              reduzir={reduzir}
            />
          ))}

          <View
            style={[
              styles.camada,
              {
                left: NOME.x,
                top: NOME.y - NOME.topoDoDesenho,
                width: NOME_LARGURA,
                height: NOME_ALTURA,
              },
            ]}
            pointerEvents="none">
            {LETRAS_DO_NOME.map((d, i) => (
              <LetraAnimada
                key={i}
                d={d}
                atraso={ENTRADA.primeiraLetra + i * ENTRADA.entreLetras}
                reduzir={reduzir}
              />
            ))}
          </View>

          {fontesResolvidas && <Lema inicio={inicio} reduzir={reduzir} />}
        </View>
      </Animated.View>
    </Animated.View>
  );
}

/** Cada letra cai de cima com uma mola um pouco solta, então o nome "pula" da esquerda para a direita. */
function LetraAnimada({ d, atraso, reduzir }: { d: string; atraso: number; reduzir: boolean }) {
  const y = useSharedValue(reduzir ? 0 : -42);
  const opacidade = useSharedValue(reduzir ? 1 : 0);

  useEffect(() => {
    if (reduzir) return;
    y.value = withDelay(atraso, withSpring(0, { damping: 9, stiffness: 190, mass: 1 }));
    opacidade.value = withDelay(atraso, withTiming(1, { duration: 140 }));
  }, [reduzir, atraso, y, opacidade]);

  const estilo = useAnimatedStyle(() => ({
    opacity: opacidade.value,
    transform: [{ translateY: y.value }],
  }));

  return (
    <Animated.View style={[StyleSheet.absoluteFill, estilo]}>
      <LetraDoNome d={d} />
    </Animated.View>
  );
}

type FaiscaAnimadaProps = {
  x: number;
  y: number;
  giro: number;
  atraso: number;
  reduzir: boolean;
};

/** A faísca abre girando um pouco e volta ao tamanho de repouso. */
function FaiscaAnimada({ x, y, giro, atraso, reduzir }: FaiscaAnimadaProps) {
  const escala = useSharedValue(reduzir ? 1 : 0);
  const rotacao = useSharedValue(reduzir ? 0 : giro);

  useEffect(() => {
    if (reduzir) return;
    escala.value = withDelay(atraso, withSpring(1, { damping: 7, stiffness: 200, mass: 1 }));
    rotacao.value = withDelay(atraso, withSpring(0, { damping: 12, stiffness: 120, mass: 1 }));
  }, [reduzir, atraso, escala, rotacao]);

  const estilo = useAnimatedStyle(() => ({
    opacity: Math.min(escala.value * 2, 1),
    transform: [{ scale: escala.value }, { rotate: `${rotacao.value}deg` }],
  }));

  return (
    <Animated.View
      style={[
        styles.camada,
        { left: x, top: y, width: TAMANHO_DA_FAISCA, height: TAMANHO_DA_FAISCA },
        estilo,
      ]}>
      <Faisca tamanho={TAMANHO_DA_FAISCA} />
    </Animated.View>
  );
}

function Lema({ inicio, reduzir }: { inicio: number; reduzir: boolean }) {
  const opacidade = useSharedValue(reduzir ? 0.95 : 0);
  const sobe = useSharedValue(reduzir ? 0 : 10);

  useEffect(() => {
    if (reduzir) return;
    const atraso = Math.max(0, ENTRADA.lema - (Date.now() - inicio));
    opacidade.value = withDelay(atraso, withTiming(0.95, { duration: 500 }));
    sobe.value = withDelay(atraso, withTiming(0, { duration: 500, easing: SUAVE }));
  }, [reduzir, inicio, opacidade, sobe]);

  const estilo = useAnimatedStyle(() => ({
    opacity: opacidade.value,
    transform: [{ translateY: sobe.value }],
  }));

  return <Animated.Text style={[styles.lema, estilo]}>Receitas para assar hoje</Animated.Text>;
}

const styles = StyleSheet.create({
  raiz: {
    ...StyleSheet.absoluteFill,
    zIndex: 1000,
    elevation: 1000,
    overflow: 'hidden',
    backgroundColor: colors.morango,
  },
  quadro: {
    position: 'absolute',
    width: QUADRO.largura,
    height: QUADRO.altura,
  },
  camada: {
    position: 'absolute',
  },
  lema: {
    position: 'absolute',
    left: 0,
    width: QUADRO.largura,
    top: LEMA_Y,
    fontFamily: fontFamily.bodySemiBold,
    fontSize: 17,
    lineHeight: 27,
    textAlign: 'center',
    color: colors.creme,
  },
});
