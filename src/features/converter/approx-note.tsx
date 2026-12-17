import { StyleSheet, Text } from 'react-native';

import { colors, spacing, typography } from '@/theme';

/** O aviso de que o peso depende do ingrediente. */
export function ApproxNote() {
  return (
    <Text style={styles.nota}>
      Valores aproximados: o peso depende do ingrediente e de como ele é medido.
    </Text>
  );
}

const styles = StyleSheet.create({
  nota: {
    ...typography.label,
    paddingHorizontal: spacing.xs,
    color: colors.textoSuave,
  },
});
