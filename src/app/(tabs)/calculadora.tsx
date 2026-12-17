import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, layout, spacing, typography } from '@/theme';

/** Tela provisória, para a aba não ficar sem destino. A issue #47 troca este arquivo pelo conversor. */
export default function Calculadora() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.raiz, { paddingTop: insets.top + spacing.lg }]}>
      <View style={styles.coluna}>
        <Text role="heading" style={styles.titulo}>
          Calculadora
        </Text>
        <Text style={styles.texto}>Em construção. Em breve, aqui você converte medidas.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  raiz: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    backgroundColor: colors.creme,
  },
  coluna: {
    width: '100%',
    maxWidth: layout.maxContentWidth,
    gap: spacing.md,
  },
  titulo: {
    ...typography.title,
    fontSize: 26,
    color: colors.morangoDoce,
  },
  texto: {
    ...typography.tagline,
    color: colors.textoSuave,
  },
});
