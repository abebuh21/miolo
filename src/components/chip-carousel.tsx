import { useState, type ReactNode } from 'react';
import {
  ScrollView,
  StyleSheet,
  View,
  type LayoutChangeEvent,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  type ScrollViewProps,
} from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

import { spacing } from '@/theme';

const LARGURA_DO_FADE = 48;

type ChipCarouselProps = Pick<ScrollViewProps, 'role' | 'accessibilityLabel'> & {
  children: ReactNode;
  /** A cor que está atrás dos chips: é para ela que o degradê desmancha. */
  fundo: string;
  /** Espaço entre os chips. */
  espaco?: number;
  centralizar?: boolean;
};

/** Linha de chips que rola de lado, com um degradê na borda direita enquanto ainda há o que rolar. */
export function ChipCarousel({
  children,
  fundo,
  espaco = spacing.xs,
  centralizar,
  ...acessibilidade
}: ChipCarouselProps) {
  const [medidas, setMedidas] = useState({ visivel: 0, total: 0, deslocamento: 0 });
  const temMais =
    medidas.total > medidas.visivel + 1 && medidas.deslocamento + medidas.visivel < medidas.total - 1;

  const aoMedir = (evento: LayoutChangeEvent) => {
    const visivel = evento.nativeEvent.layout.width;
    setMedidas((atual) => ({ ...atual, visivel }));
  };
  const aoRolar = (evento: NativeSyntheticEvent<NativeScrollEvent>) => {
    const deslocamento = evento.nativeEvent.contentOffset.x;
    setMedidas((atual) => ({ ...atual, deslocamento }));
  };

  return (
    <View onLayout={aoMedir}>
      <ScrollView
        horizontal
        {...acessibilidade}
        showsHorizontalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        scrollEventThrottle={16}
        onScroll={aoRolar}
        onContentSizeChange={(total) => setMedidas((atual) => ({ ...atual, total }))}
        contentContainerStyle={[{ gap: espaco }, centralizar && styles.centralizado]}>
        {children}
      </ScrollView>
      {temMais && <Degrade fundo={fundo} />}
    </View>
  );
}

function Degrade({ fundo }: { fundo: string }) {
  const id = `fadeDosChips${fundo.replace('#', '')}`;

  return (
    <View style={styles.degrade} pointerEvents="none" aria-hidden>
      <Svg width="100%" height="100%">
        <Defs>
          <LinearGradient id={id} x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0" stopColor={fundo} stopOpacity={0} />
            <Stop offset="1" stopColor={fundo} stopOpacity={1} />
          </LinearGradient>
        </Defs>
        <Rect width="100%" height="100%" fill={`url(#${id})`} />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  centralizado: {
    alignItems: 'center',
  },
  degrade: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    width: LARGURA_DO_FADE,
  },
});
