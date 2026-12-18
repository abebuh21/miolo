import { StyleSheet, View } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

import { colors } from '@/theme';

/** Quanto do fundo da tela cobre a base do degradê: o suficiente para não distrair atrás do botão. */
const OPACIDADE_NA_BASE = 0.95;
/** Onde o degradê chega à opacidade da base, de 0 (topo) a 1 (base). */
const PONTO_DA_BASE = 0.6;

/** Um degradê da cor de fundo da tela, de transparente em cima a quase opaco embaixo. */
export function FooterFade() {
  return (
    <View pointerEvents="none" aria-hidden style={StyleSheet.absoluteFill}>
      <Svg width="100%" height="100%">
        <Defs>
          <LinearGradient id="fadeDoRodape" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={colors.creme} stopOpacity={0} />
            <Stop offset={PONTO_DA_BASE} stopColor={colors.creme} stopOpacity={OPACIDADE_NA_BASE} />
            <Stop offset="1" stopColor={colors.creme} stopOpacity={OPACIDADE_NA_BASE} />
          </LinearGradient>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#fadeDoRodape)" />
      </Svg>
    </View>
  );
}
