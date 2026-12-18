import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { colors, radius } from '@/theme';

import { PADDING_DO_CARD } from './layout';

type CartaoProps = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  /** Sem fundo, borda nem margem interna: para quando a própria folha já é o papel (a gaveta do Mão na massa). */
  plano?: boolean;
};

/** O fundo de papel com borda que agrupa cada parte do conversor. */
export function Cartao({ children, style, plano = false }: CartaoProps) {
  return <View style={[styles.cartao, plano && styles.plano, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  cartao: {
    padding: PADDING_DO_CARD,
    backgroundColor: colors.papel,
    borderWidth: 1,
    borderColor: colors.borda,
    borderRadius: radius.card,
  },
  plano: {
    padding: 0,
    backgroundColor: 'transparent',
    borderWidth: 0,
    borderRadius: 0,
  },
});
