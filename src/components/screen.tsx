import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AvatarPlaceholder } from '@/components/avatar-placeholder';
import { colors, layout, spacing, typography } from '@/theme';

type ScreenProps = {
  title: string;
};

export function Screen({ title }: ScreenProps) {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: insets.top + spacing.md,
          paddingLeft: insets.left + spacing.xl,
          paddingRight: insets.right + spacing.xl,
        },
      ]}>
      <View style={styles.column}>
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
            <Text style={styles.tagline}>Receitas para assar hoje</Text>
          </View>
          <AvatarPlaceholder />
        </View>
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
    gap: spacing.xxl,
  },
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
  title: {
    ...typography.title,
    color: colors.chocolate,
  },
});
