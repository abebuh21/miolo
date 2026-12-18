import { StyleSheet, Text, View } from 'react-native';

import type { Passo } from '@/features/recipes/types';
import { colors, radius, spacing, typography } from '@/theme';

const CIRCULO = 32;
const AUMENTO_MAXIMO_DO_NUMERO = 1.3;

type StepsSectionProps = {
  passos: Passo[];
};

/** Os passos, como a receita os guarda: o "×2" não mexe no texto, igual ao Mão na massa. */
export function StepsSection({ passos }: StepsSectionProps) {
  if (passos.length === 0) return null;

  const ordenados = [...passos].sort((a, b) => a.posicao - b.posicao);
  const contagem = ordenados.length === 1 ? '1 passo' : `${ordenados.length} passos`;

  return (
    <View>
      <View style={styles.header}>
        <Text role="heading" style={styles.title}>
          Modo de preparo
        </Text>
        <Text style={styles.counter}>{contagem}</Text>
      </View>
      <Text style={styles.hint}>
        Dê uma olhada antes de começar. Na hora, o Mão na massa guia você passo a passo.
      </Text>
      <View role="list" style={styles.list}>
        {ordenados.map(({ id, titulo, instrucao }, indice) => (
          <View
            key={id}
            role="listitem"
            accessible
            accessibilityLabel={`Passo ${indice + 1}, ${titulo}. ${instrucao}`}
            style={styles.card}>
            <View aria-hidden style={styles.circle}>
              <Text maxFontSizeMultiplier={AUMENTO_MAXIMO_DO_NUMERO} style={styles.number}>
                {indice + 1}
              </Text>
            </View>
            <View style={styles.texts}>
              <Text style={styles.stepTitle}>{titulo}</Text>
              <Text style={styles.instruction}>{instrucao}</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  title: {
    ...typography.sectionTitle,
    flexShrink: 1,
    color: colors.chocolate,
  },
  counter: {
    ...typography.fieldLabel,
    color: colors.folhaEscura,
  },
  hint: {
    ...typography.fieldHint,
    marginBottom: spacing.md,
    color: colors.textoSuave,
  },
  list: {
    gap: spacing.md,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    padding: spacing.lg,
    backgroundColor: colors.papel,
    borderWidth: 1,
    borderColor: colors.borda,
    borderRadius: radius.chip,
  },
  circle: {
    minWidth: CIRCULO,
    minHeight: CIRCULO,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.morangoClaro,
    borderRadius: radius.full,
  },
  number: {
    ...typography.stepNumber,
    color: colors.morangoDoce,
  },
  texts: {
    flex: 1,
    minWidth: 0,
    gap: spacing.xs,
  },
  stepTitle: {
    ...typography.tab,
    color: colors.chocolate,
  },
  instruction: {
    ...typography.message,
    color: colors.textoMedio,
  },
});
