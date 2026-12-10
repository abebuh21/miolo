import { Platform } from 'react-native';

// No celular o `aria-hidden` não chega à view nativa do SVG; na web, as props nativas geram aviso.
export const ESCONDIDO_DO_LEITOR =
  Platform.OS === 'web'
    ? ({ 'aria-hidden': true } as const)
    : ({
        accessibilityElementsHidden: true,
        importantForAccessibility: 'no-hide-descendants',
      } as const);
