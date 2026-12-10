import { StyleSheet, Text, View } from 'react-native';

import { AvatarPlaceholder } from '@/components/avatar-placeholder';
import { colors, spacing, typography } from '@/theme';

export function AppHeader() {
  return (
    <View style={styles.header}>
      <View style={styles.brand}>
        {/* TODO(logo): o ícone do pão entra à esquerda do nome. */}
        <Text
          style={styles.wordmark}
          numberOfLines={1}
          adjustsFontSizeToFit
          maxFontSizeMultiplier={1.2}>
          Miolo
        </Text>
        <Text role="heading" style={styles.tagline}>
          Receitas para assar hoje
        </Text>
      </View>
      <AvatarPlaceholder />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  brand: {
    flex: 1,
  },
  wordmark: {
    ...typography.wordmark,
    color: colors.morangoDoce,
  },
  tagline: {
    ...typography.tagline,
    color: colors.textoSuave,
  },
});
