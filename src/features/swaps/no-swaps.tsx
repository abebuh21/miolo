import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, layout, radius, spacing, typography } from '@/theme';

export function NoSwaps({ onLimpar }: { onLimpar: () => void }) {
  return (
    <View style={styles.container}>
      <Text role="heading" style={styles.title}>
        Nenhuma troca encontrada
      </Text>
      <Text style={styles.text}>Tente outro nome ou limpe os filtros.</Text>
      <Pressable
        role="button"
        onPress={onLimpar}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
        <Text style={styles.buttonText}>Limpar busca e filtros</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: spacing.md,
    paddingTop: spacing.xxl,
  },
  title: {
    ...typography.title,
    textAlign: 'center',
    color: colors.morangoDoce,
  },
  text: {
    ...typography.message,
    textAlign: 'center',
    color: colors.textoMedio,
  },
  button: {
    minHeight: layout.touchTarget,
    justifyContent: 'center',
    paddingHorizontal: spacing.xxl,
    paddingVertical: spacing.md,
    backgroundColor: colors.morangoDoce,
    borderRadius: radius.full,
  },
  pressed: {
    opacity: 0.7,
  },
  buttonText: {
    ...typography.modalButton,
    textAlign: 'center',
    color: colors.papel,
  },
});
