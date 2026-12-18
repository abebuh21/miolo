import { useMemo, useState } from 'react';
import {
  Animated,
  PanResponder,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
  type PanResponderInstance,
  type ViewProps,
} from 'react-native';

import { colors, layout, radius, spacing } from '@/theme';

/** Quanto a folha precisa descer, em px, para fechar ao soltar. */
export const ARRASTO_PARA_FECHAR = 80;
/** Velocidade da soltura (px/ms) que fecha mesmo antes do limite. */
const VELOCIDADE_PARA_FECHAR = 0.8;

export const deveFecharAoArrastar = (deslocamento: number, velocidade = 0) =>
  deslocamento >= ARRASTO_PARA_FECHAR || velocidade >= VELOCIDADE_PARA_FECHAR;

/**
 * O arrasto para baixo que fecha uma folha: devolve o deslocamento animado (para o `translateY` da folha)
 * e os gestos da barrinha. `fechar` serve para os outros caminhos (toque na barrinha, voltar do Android).
 */
export function useArrastoParaFechar(onFechar: () => void) {
  const { height: alturaDaTela } = useWindowDimensions();
  const [arrasto] = useState(() => new Animated.Value(0));
  // Na web, soltar um arrasto também dispara o toque na barrinha.
  const [arrastou, setArrastou] = useState(false);

  const fechar = useMemo(
    () => () => {
      // Fechar duas vezes reinicia a animação: só a que termina chama `onFechar`, uma vez.
      Animated.timing(arrasto, { toValue: alturaDaTela, duration: 180, useNativeDriver: true }).start(
        ({ finished }) => finished && onFechar(),
      );
    },
    [arrasto, alturaDaTela, onFechar],
  );

  const gestos: PanResponderInstance = useMemo(() => {
    const voltar = () => Animated.spring(arrasto, { toValue: 0, useNativeDriver: true }).start();
    return PanResponder.create({
      // Captura só o arrasto para baixo; o toque simples continua indo para a barrinha.
      onMoveShouldSetPanResponderCapture: (_, { dx, dy }) => dy > 6 && dy > Math.abs(dx),
      onPanResponderGrant: () => setArrastou(true),
      onPanResponderMove: (_, { dy }) => arrasto.setValue(Math.max(0, dy)),
      onPanResponderRelease: (_, { dy, vy }) => (deveFecharAoArrastar(dy, vy) ? fechar() : voltar()),
      onPanResponderTerminate: voltar,
    });
  }, [arrasto, fechar]);

  return {
    arrasto,
    fechar,
    gestos: gestos.panHandlers,
    aoPressionar: () => setArrastou(false),
    aoTocar: () => {
      if (!arrastou) fechar();
    },
  };
}

type SheetHandleProps = {
  /** O toque na barrinha. Para quem não arrasta (leitor de tela), tocar também fecha. */
  onPress: () => void;
  onPressIn?: () => void;
  /** Os gestos de arrasto, que vão na zona inteira da barrinha. */
  gestos?: ViewProps;
};

/** A barrinha do topo das folhas de baixo: 48 × 5 px, centralizada, num contêiner de largura total. */
export function SheetHandle({ onPress, onPressIn, gestos }: SheetHandleProps) {
  return (
    <View style={styles.zona} {...gestos}>
      <Pressable
        role="button"
        accessibilityLabel="Fechar"
        accessibilityHint="Também dá para arrastar a barra para baixo"
        onPressIn={onPressIn}
        onPress={onPress}
        style={styles.toque}>
        <View style={styles.barra} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  // 44 px de área para pegar a barrinha, com a barra a 12 px do topo, como no protótipo.
  zona: {
    width: '100%',
    height: layout.touchTarget,
  },
  toque: {
    flex: 1,
    alignItems: 'center',
    paddingTop: spacing.md,
  },
  barra: {
    width: layout.handleWidth,
    height: layout.handleHeight,
    backgroundColor: colors.borda,
    borderRadius: radius.full,
  },
});
