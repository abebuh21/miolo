import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, layout, spacing, typography } from '@/theme';

type ScreenProps = {
  /** Rótulo curto acima do título. */
  overline: string;
  title: string;
};

export function Screen({ overline, title }: ScreenProps) {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: insets.top + spacing.xxl,
          paddingLeft: insets.left + spacing.xl,
          paddingRight: insets.right + spacing.xl,
        },
      ]}>
      <View style={styles.column}>
        <Text style={styles.overline}>{overline}</Text>
        <Text role="heading" style={styles.title}>
          {title}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.creme,
  },
  content: {
    flexGrow: 1,
    paddingBottom: spacing.xxxl,
  },
  column: {
    width: '100%',
    maxWidth: layout.maxContentWidth,
    alignSelf: 'center',
  },
  overline: {
    ...typography.overline,
    fontSize: 14,
    lineHeight: 21,
    color: colors.folhaEscura,
  },
  title: {
    ...typography.title,
    fontSize: 28,
    lineHeight: 33,
    color: colors.morangoDoce,
  },
});
