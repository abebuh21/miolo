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
  search: { fontFamily: fontFamily.bodySemiBold, fontSize: 16 },
  tab: { fontFamily: fontFamily.bodyExtraBold, fontSize: 16, lineHeight: 22 },
  counter: { fontFamily: fontFamily.bodyExtraBold, fontSize: 13, lineHeight: 18 },
  chip: { fontFamily: fontFamily.bodyExtraBold, fontSize: 15, lineHeight: 22 },
  overline: {
    fontFamily: fontFamily.bodyExtraBold,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  cardTitle: { fontFamily: fontFamily.title, fontSize: 18, lineHeight: 22 },
  listTitle: { fontFamily: fontFamily.title, fontSize: 16, lineHeight: 21 },
  meta: { fontFamily: fontFamily.bodyBold, fontSize: 12, lineHeight: 18 },
  badge: { fontFamily: fontFamily.bodyExtraBold, fontSize: 11, lineHeight: 16 },
  message: { fontFamily: fontFamily.bodySemiBold, fontSize: 15, lineHeight: 24 },
  button: { fontFamily: fontFamily.bodyExtraBold, fontSize: 20, lineHeight: 28 },
  recipeTitle: { fontFamily: fontFamily.title, fontSize: 28, lineHeight: 36 },
  yieldNumber: { fontFamily: fontFamily.title, fontSize: 40, lineHeight: 48 },
  screenTitle: { fontFamily: fontFamily.title, fontSize: 30, lineHeight: 40 },
  sectionTitle: { fontFamily: fontFamily.title, fontSize: 22, lineHeight: 28 },
  stepNumber: { fontFamily: fontFamily.title, fontSize: 18, lineHeight: 24 },
  itemTitle: { fontFamily: fontFamily.bodyExtraBold, fontSize: 15, lineHeight: 22 },
  fieldLabel: { fontFamily: fontFamily.bodyExtraBold, fontSize: 14, lineHeight: 22 },
  fieldHint: { fontFamily: fontFamily.bodySemiBold, fontSize: 13, lineHeight: 20 },
  input: { fontFamily: fontFamily.bodySemiBold, fontSize: 16 },
  quantityInput: { fontFamily: fontFamily.bodyExtraBold, fontSize: 22 },
  switchLabel: { fontFamily: fontFamily.bodyBold, fontSize: 15, lineHeight: 22 },
  addButton: { fontFamily: fontFamily.bodyExtraBold, fontSize: 18, lineHeight: 26 },
  modalButton: { fontFamily: fontFamily.bodyExtraBold, fontSize: 17, lineHeight: 24 },
} as const satisfies Record<string, TextStyle>;
