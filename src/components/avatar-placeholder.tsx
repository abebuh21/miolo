import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, typography } from '@/theme';

const SIZE = 44;
const BORDER = 3;

export function AvatarPlaceholder() {
  return (
    <View style={styles.avatar}>
      <Text style={styles.initial} allowFontScaling={false}>
        M
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    width: SIZE,
    height: SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.morangoClaro,
    borderWidth: BORDER,
    borderColor: colors.papel,
    borderRadius: radius.full,
  },
  initial: {
    ...typography.avatarInitial,
    color: colors.morangoDoce,
  },
});
