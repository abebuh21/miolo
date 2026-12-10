import { X } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, layout, radius, spacing, typography } from '@/theme';

export const ETAPAS = [
  { id: 'dados', rotulo: '1 · Dados' },
  { id: 'ingredientes', rotulo: '2 · Ingredientes' },
  { id: 'passos', rotulo: '3 · Passos' },
] as const;

export type Etapa = (typeof ETAPAS)[number]['id'];

type ScreenHeaderProps = {
  titulo: string;
  onFechar: () => void;
};

export function ScreenHeader({ titulo, onFechar }: ScreenHeaderProps) {
  return (
    <View style={styles.header}>
      <Pressable
        role="button"
        accessibilityLabel="Fechar"
        onPress={onFechar}
        style={({ pressed }) => [styles.close, pressed && styles.pressed]}>
        <X size={22} strokeWidth={3} color={colors.chocolate} />
      </Pressable>
      <Text role="heading" style={styles.title}>
        {titulo}
      </Text>
    </View>
  );
}

type StepSelectorProps = {
  ativa: Etapa;
  onEscolher: (etapa: Etapa) => void;
};

export function StepSelector({ ativa, onEscolher }: StepSelectorProps) {
  return (
    <View style={styles.steps}>
      {ETAPAS.map(({ id, rotulo }) => {
        const selected = id === ativa;
        return (
          <Pressable
            key={id}
            role="button"
            accessibilityState={{ selected }}
            aria-selected={selected}
            onPress={() => onEscolher(id)}
            style={({ pressed }) => [
              styles.chip,
              selected && styles.selected,
              pressed && styles.pressed,
            ]}>
            <Text style={[styles.chipText, selected && styles.selectedText]}>{rotulo}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  close: {
    width: layout.touchTarget,
    height: layout.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.miolo,
    borderRadius: radius.full,
  },
  title: {
    ...typography.screenTitle,
    flex: 1,
    color: colors.morangoDoce,
  },
  // Com a fonte ampliada os chips passam para a linha de baixo em vez de cortar o texto.
  steps: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    flexGrow: 1,
    minHeight: layout.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
    backgroundColor: colors.miolo,
    borderRadius: radius.tile,
  },
  selected: {
    backgroundColor: colors.morangoDoce,
  },
  pressed: {
    opacity: 0.7,
  },
  chipText: {
    ...typography.fieldLabel,
    textAlign: 'center',
    color: colors.chocolate,
  },
  selectedText: {
    color: colors.papel,
  },
});
