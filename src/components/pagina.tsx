import type { ReactNode } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CabecalhoComVoltar } from '@/components/cabecalho-com-voltar';
import { colors, layout, spacing } from '@/theme';

/** Tela secundária: cabeçalho com voltar e conteúdo que rola e sobe com o teclado. */
export function Pagina({
  titulo,
  onVoltar,
  children,
}: {
  titulo: string;
  onVoltar?: () => void;
  children: ReactNode;
}) {
  const insets = useSafeAreaInsets();

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.raiz}>
      <ScrollView
        contentContainerStyle={[
          styles.conteudo,
          {
            paddingTop: insets.top + spacing.lg,
            paddingBottom: insets.bottom + spacing.xxxl,
            paddingLeft: insets.left + spacing.xl,
            paddingRight: insets.right + spacing.xl,
          },
        ]}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag">
        <View style={styles.coluna}>
          <CabecalhoComVoltar titulo={titulo} onVoltar={onVoltar} />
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
    gap: spacing.xl,
  },
});
