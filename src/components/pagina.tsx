import type { ReactNode } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CabecalhoComVoltar } from '@/components/cabecalho-com-voltar';
import { useTabBarHeight } from '@/components/use-tab-bar-height';
import { colors, layout, spacing } from '@/theme';

/** Tela secundária: cabeçalho com voltar e conteúdo que rola e sobe com o teclado. */
export function Pagina({
  titulo,
  onVoltar,
  emAba,
  children,
}: {
  titulo: string;
  onVoltar?: () => void;
  /** Tela que é uma aba: sem botão de voltar, e o fim da tela fica livre para a barra que flutua sobre ele. */
  emAba?: boolean;
  children: ReactNode;
}) {
  const insets = useSafeAreaInsets();
  const alturaDaBarra = useTabBarHeight();

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.raiz}>
      <ScrollView
        contentContainerStyle={[
          styles.conteudo,
          {
            paddingTop: insets.top + spacing.lg,
            paddingBottom: (emAba ? alturaDaBarra : insets.bottom) + spacing.xxxl,
            paddingLeft: insets.left + spacing.xl,
            paddingRight: insets.right + spacing.xl,
          },
        ]}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag">
        <View style={styles.coluna}>
          <CabecalhoComVoltar titulo={titulo} onVoltar={onVoltar} semVoltar={emAba} />
          {children}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  raiz: {
    flex: 1,
    backgroundColor: colors.creme,
  },
  conteudo: {
    flexGrow: 1,
    alignItems: 'center',
  },
  coluna: {
    width: '100%',
    maxWidth: layout.maxContentWidth,
    // Ocupa a altura da tela, para um bloco com `flex: 1` poder ficar no centro dela.
    flexGrow: 1,
    gap: spacing.xl,
  },
});
