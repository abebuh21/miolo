import { ScrollView, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, layout, spacing, typography } from '@/theme';

export default function NovaReceitaScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        {
          paddingBottom: insets.bottom + spacing.xl,
          paddingLeft: insets.left + spacing.xl,
          paddingRight: insets.right + spacing.xl,
        },
      ]}>
      <Text style={styles.text}>Em breve você vai cadastrar suas receitas aqui.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.creme,
  },
  content: {
    paddingTop: spacing.xl,
  },
  text: {
    ...typography.body,
    width: '100%',
    maxWidth: layout.maxContentWidth,
    alignSelf: 'center',
    color: colors.chocolate,
  },
});
