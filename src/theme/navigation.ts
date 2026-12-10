import { DefaultTheme, type Theme } from 'expo-router';

import { colors } from './colors';

export const navigationTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.morangoDoce,
    background: colors.creme,
    card: colors.creme,
    text: colors.chocolate,
    border: colors.borda,
    notification: colors.morango,
  },
};
