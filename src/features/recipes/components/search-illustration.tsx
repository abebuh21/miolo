import Svg, { Circle, Ellipse, Path } from 'react-native-svg';

import { colors } from '@/theme';

/** Lupa do estado "nenhum resultado", no mesmo estilo do caderno vazio: arco rosa, traço caramelo, folha de sálvia. */
export function SearchIllustration() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 240 200">
      {/* Fundo em arco */}
      <Path
        d="M10 105a85 85 0 0 1 85-85h50a85 85 0 0 1 85 85v49a36 36 0 0 1-36 36H46a36 36 0 0 1-36-36Z"
        fill={colors.morangoClaro}
      />
      <Ellipse cx={120} cy={178} rx={78} ry={9} fill={colors.chocolate} opacity={0.12} />
      {/* Cabo, com a sombra de baixo */}
      <Path
        d="M146 118l40 40"
        stroke={colors.crosta}
        strokeWidth={22}
        strokeLinecap="round"
        fill="none"
      />
      <Path
        d="M144 114l40 40"
        stroke={colors.caramelo}
        strokeWidth={16}
        strokeLinecap="round"
        fill="none"
      />
      {/* Lente */}
      <Circle cx={112} cy={88} r={52} fill={colors.crosta} />
      <Circle
        cx={108}
        cy={84}
        r={52}
        fill={colors.papel}
        stroke={colors.caramelo}
        strokeWidth={8}
      />
      {/* Brilho e o ponto de interrogação */}
      <Path
        d="M78 70a34 34 0 0 1 20-20"
        fill="none"
        stroke={colors.borda}
        strokeWidth={5}
        strokeLinecap="round"
      />
      <Path
        d="M94 76c0-9 6-14 14-14s14 5 14 12c0 12-14 12-14 24"
        fill="none"
        stroke={colors.morango}
        strokeWidth={7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Circle cx={108} cy={112} r={4.5} fill={colors.morango} />
      {/* Folha */}
      <Path d="M186 52c0-14 10-22 26-22h6c-2 14-12 24-26 24Z" fill={colors.salvia} />
      <Path
        d="M186 54c8-8 14-14 26-22"
        fill="none"
        stroke={colors.folhaEscura}
        strokeWidth={2.4}
        strokeLinecap="round"
      />
    </Svg>
  );
}
