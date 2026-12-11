import { StyleSheet, View } from 'react-native';

import { colors, radius } from '@/theme';

type ProgressBarProps = {
  atual: number;
  total: number;
};

/** Um segmento por passo: concluídos, atual e restantes. */
export function ProgressBar({ atual, total }: ProgressBarProps) {
  return (
    <View
      accessible
      role="progressbar"
      accessibilityLabel={`Passo ${atual} de ${total}`}
      accessibilityValue={{ min: 1, max: total, now: atual }}
      style={styles.linha}>
      {Array.from({ length: total }, (_, i) => (
        <View
          key={i}
          style={[
            styles.segmento,
            i + 1 < atual ? styles.concluido : i + 1 === atual ? styles.atual : styles.restante,
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  linha: {
    flexDirection: 'row',
    gap: 6,
  },
  segmento: {
    flex: 1,
    height: 8,
    borderRadius: radius.full,
  },
  concluido: { backgroundColor: colors.salvia },
  atual: { backgroundColor: colors.morango },
  restante: { backgroundColor: `${colors.papel}38` },
});
