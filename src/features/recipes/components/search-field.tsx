import { Search, X } from 'lucide-react-native';
import { Pressable, StyleSheet, TextInput, View, type StyleProp, type ViewStyle } from 'react-native';

import { colors, layout, radius, spacing, typography } from '@/theme';

const HEIGHT = 55;

type SearchFieldProps = {
  value: string;
  placeholder: string;
  onChangeText: (texto: string) => void;
  /** Para mudar as cores do campo, por exemplo sobre um fundo de papel. */
  style?: StyleProp<ViewStyle>;
};

export function SearchField({ value, placeholder, onChangeText, style }: SearchFieldProps) {
  return (
    <View style={[styles.container, style]}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textoSuave}
        accessibilityLabel={placeholder}
        returnKeyType="search"
        autoCorrect={false}
        style={styles.input}
      />
      {value ? (
        <Pressable
          role="button"
          accessibilityLabel="Limpar busca"
          onPress={() => onChangeText('')}
          style={styles.icon}>
          <X size={20} strokeWidth={3} color={colors.textoSuave} />
        </Pressable>
      ) : (
        <View style={styles.icon} aria-hidden>
          <Search size={20} strokeWidth={3.6} color={colors.textoSuave} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: spacing.xxl,
    paddingRight: spacing.sm,
    backgroundColor: colors.papel,
    borderRadius: radius.full,
  },
  input: {
    ...typography.search,
    flex: 1,
    minWidth: 0,
    minHeight: layout.touchTarget,
    paddingVertical: spacing.xs,
    color: colors.chocolate,
  },
  icon: {
    width: layout.touchTarget,
    height: layout.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
