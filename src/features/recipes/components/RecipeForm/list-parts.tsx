import { Plus, Trash2 } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, layout, radius, spacing, typography } from '@/theme';

const NUMBER_SIZE = 36;

export function SectionHeading({ titulo, legenda }: { titulo: string; legenda: string }) {
  return (
    <View style={styles.heading}>
      <Text role="heading" style={styles.title}>
        {titulo}
      </Text>
      <Text style={styles.caption}>{legenda}</Text>
    </View>
  );
}

export function ItemNumber({ numero, destaque }: { numero: number; destaque?: boolean }) {
  return (
    <View style={[styles.number, destaque && styles.strongNumber]} aria-hidden>
      <Text style={[styles.numberText, destaque && styles.strongNumberText]}>{numero}</Text>
    </View>
  );
}

type RemoveButtonProps = {
  rotulo: string;
  /** Por que está desabilitado (RN07). */
  motivo?: string;
  onPress: () => void;
};

export function RemoveButton({ rotulo, motivo, onPress }: RemoveButtonProps) {
  const disabled = Boolean(motivo);

  return (
    <Pressable
      role="button"
      accessibilityLabel={rotulo}
      accessibilityHint={motivo}
      accessibilityState={{ disabled }}
      aria-disabled={disabled}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.remove,
        disabled && styles.disabled,
        pressed && styles.pressed,
      ]}>
      <Trash2 size={22} strokeWidth={2.75} color={disabled ? colors.caramelo : colors.morangoDoce} />
    </Pressable>
  );
}

type AddButtonProps = {
  rotulo: string;
  /** Por que está desabilitado (limite da lista). */
  motivo?: string;
  onPress: () => void;
};

export function AddButton({ rotulo, motivo, onPress }: AddButtonProps) {
  const disabled = Boolean(motivo);

  return (
    <View style={styles.addGroup}>
      <Pressable
        role="button"
        accessibilityLabel={rotulo}
        accessibilityHint={motivo}
        accessibilityState={{ disabled }}
        aria-disabled={disabled}
        disabled={disabled}
        onPress={onPress}
        style={({ pressed }) => [
          styles.add,
          disabled && styles.addDisabled,
          pressed && styles.pressed,
        ]}>
        <View aria-hidden>
          <Plus size={22} strokeWidth={3.5} color={colors.textoMedio} />
        </View>
        <Text style={styles.addText}>{rotulo}</Text>
      </Pressable>
      {motivo ? <Text style={styles.addReason}>{motivo}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  heading: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    columnGap: spacing.md,
  },
  title: {
    ...typography.sectionTitle,
    color: colors.chocolate,
  },
  caption: {
    ...typography.fieldHint,
    color: colors.textoSuave,
  },
  number: {
    minWidth: NUMBER_SIZE,
    minHeight: NUMBER_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.salviaClara,
    borderRadius: radius.full,
  },
  strongNumber: {
    backgroundColor: colors.morangoDoce,
  },
  numberText: {
    ...typography.stepNumber,
    color: colors.folhaEscura,
  },
  strongNumberText: {
    color: colors.papel,
  },
  remove: {
    width: layout.touchTarget,
    height: layout.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.morangoClaro,
    borderRadius: radius.full,
  },
  disabled: {
    backgroundColor: colors.miolo,
  },
  pressed: {
    opacity: 0.7,
  },
  add: {
    minHeight: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    padding: spacing.md,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: colors.caramelo,
    borderRadius: radius.chip,
  },
  addGroup: {
    gap: spacing.xs,
  },
  addDisabled: {
    opacity: 0.5,
  },
  addReason: {
    ...typography.fieldHint,
    textAlign: 'center',
    color: colors.textoSuave,
  },
  addText: {
    ...typography.addButton,
    flexShrink: 1,
    textAlign: 'center',
    color: colors.textoMedio,
  },
});
