import { Info } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '@/theme';

export function CatalogNotice() {
  return (
    <View style={styles.container}>
      <View aria-hidden>
        <Info size={20} strokeWidth={2.4} color={colors.folhaEscura} />
      </View>
      <Text style={styles.text}>
        Receitas do catálogo não mudam! Você pode tirá-las daqui, mas só as suas podem ser editadas
        ou excluídas.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.md,
    backgroundColor: colors.salviaClara,
    borderRadius: radius.tile,
  },
  text: {
    ...typography.meta,
    flex: 1,
    color: colors.folhaEscura,
  },
});
