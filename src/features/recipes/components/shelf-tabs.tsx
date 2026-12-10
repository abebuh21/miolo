import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { FiltroDeReceitas } from '@/db/recipes-repository';
import { colors, layout, radius, spacing, typography } from '@/theme';

export type Aba = FiltroDeReceitas['aba'];

const COUNTER_SIZE = 24;

type ShelfTabsProps = {
  ativa: Aba;
  /** Quantidade em Minhas Receitas. Fica oculta até a primeira leitura. */
  totalMinhas?: number;
  onMudar: (aba: Aba) => void;
};

export function ShelfTabs({ ativa, totalMinhas, onMudar }: ShelfTabsProps) {
  return (
    <View role="tablist" style={styles.container}>
      <Tab label="Catálogo" selected={ativa === 'catalogo'} onPress={() => onMudar('catalogo')} />
      <Tab
        label="Minhas Receitas"
        count={totalMinhas}
        selected={ativa === 'minhas'}
        onPress={() => onMudar('minhas')}
      />
    </View>
  );
}

type TabProps = {
  label: string;
  count?: number;
  selected: boolean;
  onPress: () => void;
};

function Tab({ label, count, selected, onPress }: TabProps) {
  const itens = count === 1 ? '1 receita' : `${count} receitas`;

  return (
    <Pressable
      role="tab"
      accessibilityState={{ selected }}
      aria-selected={selected}
      accessibilityLabel={count === undefined ? label : `${label}, ${itens}`}
      onPress={onPress}
      style={({ pressed }) => [
        styles.tab,
        count !== undefined && styles.counted,
        selected && styles.selected,
        pressed && styles.pressed,
      ]}>
      <Text style={[styles.label, selected && styles.selectedLabel]} maxFontSizeMultiplier={1.4}>
        {label}
      </Text>
      {count !== undefined && (
        <View style={styles.counter}>
          <Text
            style={[styles.counterText, selected && styles.selectedCounterText]}
            maxFontSizeMultiplier={1.2}>
            {count}
          </Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: spacing.xs,
    padding: spacing.sm,
    backgroundColor: colors.miolo,
    borderRadius: radius.tabs,
  },
  tab: {
    flexGrow: 3,
    flexShrink: 1,
    flexBasis: 'auto',
    minHeight: layout.touchTarget,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  // A aba com contador já é mais larga, então recebe menos do espaço que sobra.
  counted: {
    flexGrow: 1,
  },
  selected: {
    backgroundColor: colors.morangoDoce,
  },
  pressed: {
    opacity: 0.7,
  },
  label: {
    ...typography.tab,
    flexShrink: 1,
    textAlign: 'center',
    color: colors.chocolate,
  },
  selectedLabel: {
    color: colors.papel,
  },
  counter: {
    minWidth: COUNTER_SIZE,
    minHeight: COUNTER_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xs,
    backgroundColor: colors.papel,
    borderRadius: radius.full,
  },
  counterText: {
    ...typography.counter,
    color: colors.chocolate,
  },
  selectedCounterText: {
    color: colors.morangoDoce,
  },
});
