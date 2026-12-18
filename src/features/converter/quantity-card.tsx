import { CircleAlert } from 'lucide-react-native';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import type { UnidadeDeMedida } from '@/features/measures/units';
import { colors, fontFamily, layout, radius, spacing, typography } from '@/theme';

import { Cartao } from './card';
import type { TomDoChip } from '@/components/chip';
import { UNIDADES_DO_CONVERSOR, UnitChips } from './unit-chips';

const TAMANHO_MAXIMO_DO_VALOR = 8;
const ALTURA_DO_CAMPO = 55;
const PADDING_DO_CAMPO = 22;
const AUMENTO_MAXIMO_DA_FONTE = 1.3;

type QuantityCardProps = {
  texto: string;
  onChangeText: (texto: string) => void;
  unidade: UnidadeDeMedida;
  onSelecionarUnidade: (unidade: UnidadeDeMedida) => void;
  /** Mensagem curta abaixo do campo. */
  erro?: string | null;
  /** Sem o cartão em volta. */
  plano?: boolean;
  /** A cor da unidade escolhida. */
  tomDosChips?: TomDoChip;
};

/** O valor a converter e as unidades. */
export function QuantityCard({
  texto,
  onChangeText,
  unidade,
  onSelecionarUnidade,
  erro,
  plano,
  tomDosChips,
}: QuantityCardProps) {
  const opcao = UNIDADES_DO_CONVERSOR.find((u) => u.valor === unidade);

  return (
    <Cartao plano={plano} style={styles.cartao}>
      <View style={[styles.campo, erro ? styles.invalido : null]}>
        <TextInput
          value={texto}
          onChangeText={onChangeText}
          accessibilityLabel="Valor a converter"
          accessibilityHint={opcao ? `Em ${opcao.falado}` : undefined}
          aria-invalid={!!erro}
          keyboardType="decimal-pad"
          inputMode="decimal"
          maxLength={TAMANHO_MAXIMO_DO_VALOR}
          selectTextOnFocus
          autoCorrect={false}
          maxFontSizeMultiplier={AUMENTO_MAXIMO_DA_FONTE}
          placeholderTextColor={colors.textoSuave}
          style={styles.numero}
        />
        <Text
          aria-hidden
          maxFontSizeMultiplier={AUMENTO_MAXIMO_DA_FONTE}
          style={styles.unidade}>
          {opcao?.rotulo}
        </Text>
      </View>
      {erro ? (
        <View style={styles.erro} accessibilityLiveRegion="polite" role="alert">
          <View style={styles.erroIcone} aria-hidden>
            <CircleAlert size={16} strokeWidth={2.75} color={colors.morangoDoce} />
          </View>
          <Text style={styles.erroTexto}>{erro}</Text>
        </View>
      ) : null}
      <UnitChips selecionada={unidade} onSelecionar={onSelecionarUnidade} tom={tomDosChips} />
    </Cartao>
  );
}

const styles = StyleSheet.create({
  cartao: {
    gap: spacing.lg,
  },
  campo: {
    minHeight: ALTURA_DO_CAMPO,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: PADDING_DO_CAMPO,
    backgroundColor: colors.creme,
    borderWidth: 1,
    borderColor: colors.borda,
    borderRadius: radius.full,
  },
  invalido: {
    borderWidth: 2,
    borderColor: colors.morangoDoce,
  },
  numero: {
    flex: 1,
    minWidth: 0,
    minHeight: layout.touchTarget,
    paddingVertical: 0,
    fontFamily: fontFamily.title,
    fontSize: 32,
    color: colors.chocolate,
  },
  unidade: {
    fontFamily: fontFamily.bodyExtraBold,
    fontSize: 18,
    color: colors.textoSuave,
  },
  erro: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  erroIcone: {
    paddingTop: 2,
  },
  erroTexto: {
    ...typography.fieldHint,
    flex: 1,
    color: colors.morangoDoce,
  },
});
