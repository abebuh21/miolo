import Svg, { Circle, Ellipse, Path, Rect } from 'react-native-svg';

import { colors } from '@/theme';

/** Caderno com marcador do estado vazio, com os mesmos traços do Figma. */
export function NotebookIllustration() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 240 200">
      {/* Fundo em arco */}
      <Path
        d="M10 105a85 85 0 0 1 85-85h50a85 85 0 0 1 85 85v49a36 36 0 0 1-36 36H46a36 36 0 0 1-36-36Z"
        fill={colors.morangoClaro}
      />
      <Ellipse cx={120} cy={178} rx={78} ry={9} fill={colors.chocolate} opacity={0.12} />
      <Rect x={64} y={40} width={112} height={136} rx={14} fill={colors.crosta} />
      <Rect
        x={74}
        y={34}
        width={112}
        height={136}
        rx={14}
        fill={colors.papel}
        stroke={colors.caramelo}
        strokeWidth={3}
      />
      {[56, 82, 108, 134].map((y) => (
        <Circle key={y} cx={74} cy={y} r={5} fill={colors.caramelo} />
      ))}
      <Path
        d="M104 66h56M104 88h56M104 110h40"
        stroke={colors.borda}
        strokeWidth={3}
        strokeLinecap="round"
      />
      <Path d="M158 34v44l10-8 10 8V34Z" fill={colors.morango} />
      <Path d="M182 150c0-14 10-22 26-22h6c-2 14-12 24-26 24Z" fill={colors.salvia} />
      <Path
        d="M182 152c8-8 14-14 26-22"
        fill="none"
        stroke={colors.folhaEscura}
        strokeWidth={2.4}
        strokeLinecap="round"
      />
    </Svg>
  );
}
