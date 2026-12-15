import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '@/theme';

import type { FormReceita } from '../../form-state';
import { LIMITE_UNIDADE_RENDIMENTO, maximoDoCampo } from '../../limites';
import { RowErrors, TextField } from './field';

type YieldSectionProps = {
  form: FormReceita;
  onMudar: (mudanca: Partial<FormReceita>) => void;
};

export function YieldSection({ form, onMudar }: YieldSectionProps) {
  return (
    <View style={styles.card}>
      <View style={styles.heading}>
        <Text role="heading" style={styles.title}>
          Rendimento base
        </Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Obrigatório</Text>
        </View>
      </View>
      <Text style={styles.help}>É a partir dele que o app escala e recalcula tudo.</Text>

      <View style={styles.row}>
        <TextField
          campo="rendimentoQtd"
          rotulo="Quantidade"
          semMensagem
          descricao="Quantidade do rendimento, obrigatória"
          placeholder="8"
          keyboardType="decimal-pad"
          inputMode="decimal"
          style={styles.quantity}
          inputStyle={styles.quantityInput}
          value={form.rendimentoQtd}
          onChangeText={(rendimentoQtd) => onMudar({ rendimentoQtd })}
        />
        <TextField
          campo="rendimentoUnidade"
          rotulo="Unidade"
          semMensagem
          descricao="Unidade de rendimento, obrigatória"
          placeholder="pães"
          autoCapitalize="none"
          style={styles.unit}
          maxLength={maximoDoCampo(LIMITE_UNIDADE_RENDIMENTO, form.rendimentoUnidade)}
          value={form.rendimentoUnidade}
          onChangeText={(rendimentoUnidade) => onMudar({ rendimentoUnidade })}
        />
      </View>
      <RowErrors campos={['rendimentoQtd', 'rendimentoUnidade']} />
      <Text style={styles.examples}>Exemplos: fatias, forma média, docinhos.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.sm,
    padding: spacing.lg,
    backgroundColor: colors.salviaClara,
    borderWidth: 2,
    borderColor: colors.manjericao,
    borderRadius: radius.card,
  },
  heading: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  title: {
    ...typography.sectionTitle,
    color: colors.chocolate,
  },
  badge: {
    paddingHorizontal: spacing.md,
    paddingVertical: 3,
    backgroundColor: colors.morangoDoce,
    borderRadius: radius.full,
  },
  badgeText: {
    ...typography.labelActive,
    color: colors.papel,
  },
  help: {
    ...typography.fieldHint,
    color: colors.folhaEscura,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  quantity: {
    flex: 1,
  },
  quantityInput: {
    ...typography.quantityInput,
    textAlign: 'center',
  },
  unit: {
    flex: 2,
  },
  examples: {
    ...typography.meta,
    color: colors.folhaEscura,
  },
});
