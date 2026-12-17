import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, layout, radius, spacing, typography } from '@/theme';

import type { ModoDeMedida } from '../measure-mode';

const OPCOES: readonly { modo: ModoDeMedida; rotulo: string }[] = [
  { modo: 'original', rotulo: 'Original' },
  { modo: 'caseiras', rotulo: 'Medidas caseiras' },
];

type MeasureModeSelectorProps = {
  modo: ModoDeMedida;
  onMudar: (modo: ModoDeMedida) => void;
};

/** "Original | Medidas caseiras", no desenho do seletor de abas da Estante. */
export function MeasureModeSelector({ modo, onMudar }: MeasureModeSelectorProps) {
  return (
    <View role="radiogroup" accessibilityLabel="Unidade das quantidades" style={styles.container}>
      {OPCOES.map(({ modo: opcao, rotulo }) => {
        const marcado = opcao === modo;

        return (
          <Pressable
            key={opcao}
            role="radio"
            accessibilityState={{ checked: marcado, selected: marcado }}
            aria-checked={marcado}
            onPress={() => onMudar(opcao)}
            style={({ pressed }) => [styles.option, marcado && styles.selected, pressed && styles.pressed]}>
            <Text
              maxFontSizeMultiplier={1.4}
              style={[styles.label, marcado && styles.selectedLabel]}>
              {rotulo}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: spacing.xs,
    padding: spacing.sm,
    marginVertical: spacing.sm,
    backgroundColor: colors.miolo,
    borderRadius: radius.tabs,
  },
  option: {
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 0,
    minHeight: layout.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  // morangoDoce, como a aba ativa da Estante: o texto claro precisa de contraste 4,5:1.
  selected: {
    backgroundColor: colors.morangoDoce,
  },
  pressed: {
    opacity: 0.7,
  },
  label: {
    ...typography.tab,
    textAlign: 'center',
    color: colors.chocolate,
  },
  selectedLabel: {
    color: colors.papel,
  },
});
