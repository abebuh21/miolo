import { StyleSheet, Text, View } from 'react-native';

import { colors, typography } from '@/theme';

type ScreenHeadingProps = {
  /** Rótulo curto acima do título. */
  overline: string;
  title: string;
};

export function ScreenHeading({ overline, title }: ScreenHeadingProps) {
  return (
    <View>
      <Text style={styles.overline}>{overline}</Text>
      <Text role="heading" style={styles.title}>
        {title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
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
