import { Check } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ChipCarousel } from '@/components/chip-carousel';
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
    <ChipCarousel fundo={colors.creme}>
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
            {/* O check marca a seleção sem depender só da cor. */}
            {selected && (
              <View aria-hidden>
                <Check size={14} strokeWidth={4} color={colors.papel} />
              </View>
            )}
            <Text style={[styles.label, selected && styles.selectedLabel]}>{label}</Text>
          </Pressable>
        );
      })}
    </ChipCarousel>
  );
}

const styles = StyleSheet.create({
  chip: {
    minWidth: layout.touchTarget,
    minHeight: layout.touchTarget,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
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
