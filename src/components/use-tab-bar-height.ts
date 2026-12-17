import { BottomTabBarHeightContext } from 'expo-router/js-tabs';
import { useContext } from 'react';

/** O quanto a barra de abas cobre do fim da tela (inclui a subida do "+"). Fora das abas, 0. */
export function useTabBarHeight(): number {
  return useContext(BottomTabBarHeightContext) ?? 0;
}
