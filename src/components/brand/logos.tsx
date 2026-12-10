import type { ComponentType } from 'react';
import { View } from 'react-native';
import type { SvgProps } from 'react-native-svg';

import Horizontal from './generated/logo-horizontal';
import Icone from './generated/logo-icone';
import Vertical from './generated/logo-vertical';

type LogoProps = {
  /** A altura é calculada pela proporção do desenho. */
  width: number;
  accessibilityLabel?: string;
};

function criarLogo(Desenho: ComponentType<SvgProps>, larguraBase: number, alturaBase: number) {
  return function Logo({ width, accessibilityLabel = 'Miolo' }: LogoProps) {
    return (
      <View accessible accessibilityRole="image" accessibilityLabel={accessibilityLabel}>
        <Desenho width={width} height={(width * alturaBase) / larguraBase} />
      </View>
    );
  };
}

// As medidas são as do viewBox de cada SVG em `assets/brand/`.
export const LogoHorizontal = criarLogo(Horizontal, 375, 150);
export const LogoIcone = criarLogo(Icone, 512, 512);
export const LogoVertical = criarLogo(Vertical, 321, 319);
