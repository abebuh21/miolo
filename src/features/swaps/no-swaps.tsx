import { Pressable, StyleSheet, Text, View } from 'react-native';

import { SearchIllustration } from '@/features/recipes/components/search-illustration';
import { colors, layout, radius, spacing, typography } from '@/theme';

export function NoSwaps({ onLimpar }: { onLimpar: () => void }) {
  return (
    <View style={styles.container}>
      <View style={styles.desenho} aria-hidden>
        <SearchIllustration />
      </View>
      <View style={styles.mensagem}>
        <Text role="heading" style={styles.title}>
          Nenhuma troca encontrada
        </Text>
        <Text style={styles.text}>Tente outro nome ou limpe os filtros.</Text>
      </View>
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
  // A mensagem fica no meio do espaço da lista e o botão bem abaixo dela.
  container: {
    minHeight: 400,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xxxl + spacing.lg,
  },
  desenho: {
    width: 180,
    height: 150,
  },
  mensagem: {
    alignItems: 'center',
    gap: spacing.xs,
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
