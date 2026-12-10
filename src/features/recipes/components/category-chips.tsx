import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import { colors, layout, radius, spacing, typography } from '@/theme';

import { rotuloCategoria } from '../formatters';
import { CATEGORIAS, type Categoria } from '../types';

type CategoryChipsProps = {
  /** `undefined` significa "Todas". */
  selecionada?: Categoria;
  onSelecionar: (categoria: Categoria | undefined) => void;
};

export function CategoryChips({ selecionada, onSelecionar }: CategoryChipsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={styles.content}>
      {[undefined, ...CATEGORIAS].map((categoria) => {
        const selected = categoria === selecionada;
        const label = categoria ? rotuloCategoria(categoria) : 'Todas';

        return (
          <Pressable
            key={label}
            role="button"
            accessibilityState={{ selected }}
            aria-selected={selected}
            // Tocar de novo na categoria marcada volta para "Todas".
            onPress={() => onSelecionar(selected ? undefined : categoria)}
            style={({ pressed }) => [
              styles.chip,
              selected && styles.selected,
              pressed && styles.pressed,
            ]}>
            <Text style={[styles.label, selected && styles.selectedLabel]}>{label}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  // Os chips preenchem a largura quando cabem todos; se não, a linha rola.
  content: {
    flexGrow: 1,
    gap: spacing.xs,
  },
  chip: {
    flexGrow: 1,
    minWidth: layout.touchTarget,
    minHeight: layout.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xs,
    backgroundColor: colors.papel,
    borderWidth: 1,
    borderColor: colors.borda,
    borderRadius: radius.chip,
  },
  selected: {
    backgroundColor: colors.chocolate,
    borderColor: colors.chocolate,
  },
  pressed: {
    opacity: 0.7,
  },
  label: {
    ...typography.chip,
    color: colors.chocolate,
  },
  selectedLabel: {
    color: colors.papel,
  },
});
