import type { TextStyle } from 'react-native';

import { fonts } from './colors';

// Cada peso da Baloo 2 é uma família própria; por isso não usamos fontWeight.
export const fontFamily = {
  title: fonts.title,
  body: fonts.body,
  bodySemiBold: 'Baloo2_600SemiBold',
  bodyBold: 'Baloo2_700Bold',
  bodyExtraBold: fonts.bodyBold,
} as const;

export const typography = {
  wordmark: { fontFamily: fonts.wordmark, fontSize: 40, lineHeight: 48 },
  tagline: { fontFamily: fontFamily.bodyBold, fontSize: 12, lineHeight: 18 },
  avatarInitial: { fontFamily: fontFamily.title, fontSize: 20 },
  title: { fontFamily: fontFamily.title, fontSize: 24, lineHeight: 32 },
  headerTitle: { fontFamily: fontFamily.title, fontSize: 20 },
  body: { fontFamily: fontFamily.body, fontSize: 16, lineHeight: 24 },
  label: { fontFamily: fontFamily.bodySemiBold, fontSize: 12, lineHeight: 16 },
  labelActive: { fontFamily: fontFamily.bodyExtraBold, fontSize: 12, lineHeight: 16 },
} as const satisfies Record<string, TextStyle>;
