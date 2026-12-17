import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ScreenHeading } from '@/components/screen';
import { useTabBarHeight } from '@/components/use-tab-bar-height';
import { colors, layout, spacing } from '@/theme';

import { Conversor } from './converter';
import { ESPACO_ENTRE_CARDS } from './layout';
import { QuickReference } from './quick-reference';

/** A aba Calculadora: o conversor de medidas e a referência rápida. Não grava nada. */
export function CalculatorScreen() {
  const insets = useSafeAreaInsets();
  const alturaDaBarra = useTabBarHeight();

  return (
    <ScrollView
      style={styles.tela}
      contentContainerStyle={[
        styles.conteudo,
        {
          paddingTop: insets.top + spacing.xxl,
          paddingLeft: insets.left + spacing.xl,
          paddingRight: insets.right + spacing.xl,
          // A barra de abas flutua sobre o fim da tela.
          paddingBottom: alturaDaBarra + spacing.lg,
        },
      ]}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      automaticallyAdjustKeyboardInsets>
      <View style={styles.coluna}>
        <ScreenHeading overline="Conversor de medidas" title="Sem medidor? A gente te ajuda!" />
        <Conversor />
        <QuickReference />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: colors.creme,
  },
  conteudo: {
    width: '100%',
    maxWidth: layout.maxContentWidth + spacing.xl * 2,
    alignSelf: 'center',
  },
  coluna: {
    gap: ESPACO_ENTRE_CARDS,
  },
});
