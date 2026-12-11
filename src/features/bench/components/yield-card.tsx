import { Minus, Plus } from 'lucide-react-native';
import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { formatarNumero } from '@/features/calculator/format-quantity';
import { flexionarUnidade, formatarRendimento } from '@/features/recipes/formatters';
import { colors, radius, spacing, typography } from '@/theme';

import { lerQuantidade, QUANTIDADE_MAXIMA, QUANTIDADE_MINIMA } from '../desired-quantity';
import type { useScale } from '../use-scale';

const ROUND_BUTTON = 48;
const INVALID_MESSAGE = `Digite um número de ${QUANTIDADE_MINIMA} a ${QUANTIDADE_MAXIMA}.`;

type YieldCardProps = {
  escala: ReturnType<typeof useScale>;
  base: number;
  unidade: string;
};

/** RF06: "Quanto você quer fazer?" */
export function YieldCard({ escala, base, unidade }: YieldCardProps) {
  const { desejada, multiplicador, naBase } = escala;
  // `null`: o número não está sendo digitado.
  const [rascunho, setRascunho] = useState<string | null>(null);
  const [invalido, setInvalido] = useState(false);
  // O teclado dispara "concluir" e depois "perder o foco": só o primeiro vale.
  const pendente = useRef<string | null>(null);

  const anunciada = useRef(desejada);
  useEffect(() => {
    if (anunciada.current === desejada) return;
    anunciada.current = desejada;
    AccessibilityInfo.announceForAccessibility(
      `${formatarRendimento(desejada, unidade)}, ${multiplicador}`,
    );
  }, [desejada, unidade, multiplicador]);

  useEffect(() => {
    if (invalido) AccessibilityInfo.announceForAccessibility(INVALID_MESSAGE);
  }, [invalido]);

  const digitar = (texto: string) => {
    pendente.current = texto;
    setRascunho(texto);
    setInvalido(false);
  };

  const abrir = () => digitar(formatarNumero(desejada));

  const concluir = () => {
    const texto = pendente.current;
    if (texto === null) return;
    pendente.current = null;
    setRascunho(null);

    const valor = lerQuantidade(texto);
    // Fechar sem mexer não é erro, mesmo se a receita base estiver fora do intervalo.
    if (texto === formatarNumero(desejada)) return;
    if (valor === null) setInvalido(true);
    else escala.definir(valor);
  };

  /** Os botões descartam o que estiver sendo digitado. */
  const tocar = (acao: () => void) => () => {
    pendente.current = null;
    setRascunho(null);
    setInvalido(false);
    acao();
  };

  const noMinimo = desejada <= QUANTIDADE_MINIMA;
  const noMaximo = desejada >= QUANTIDADE_MAXIMA;

  return (
    <View style={styles.card}>
      <View style={styles.heading}>
        <Text role="heading" style={styles.question}>
          Quanto você quer fazer?
        </Text>
        <View style={styles.multiplier}>
          <Text style={styles.multiplierText}>{multiplicador}</Text>
        </View>
      </View>

      <View style={styles.controls}>
        <Pressable
          role="button"
          accessibilityLabel="Diminuir quantidade"
          disabled={noMinimo}
          onPress={tocar(escala.diminuir)}
          style={({ pressed }) => [
            styles.round,
            styles.minus,
            noMinimo && styles.disabled,
            pressed && styles.pressed,
          ]}>
          <Minus size={22} strokeWidth={3.5} color={colors.chocolate} />
        </Pressable>

        <View style={styles.amount}>
          {rascunho === null ? (
            <Pressable
              role="button"
              accessibilityLabel={`${formatarRendimento(desejada, unidade)}. Digitar a quantidade`}
              onPress={abrir}
              style={({ pressed }) => [styles.numberTarget, pressed && styles.pressed]}>
              <Text style={styles.number}>{formatarNumero(desejada)}</Text>
            </Pressable>
          ) : (
            <TextInput
              accessibilityLabel={`Quantidade desejada, de ${QUANTIDADE_MINIMA} a ${QUANTIDADE_MAXIMA}`}
              value={rascunho}
              onChangeText={digitar}
              onSubmitEditing={concluir}
              onBlur={concluir}
              inputMode="decimal"
              returnKeyType="done"
              autoFocus
              selectTextOnFocus
              maxLength={6}
              style={[styles.number, styles.input]}
            />
          )}
          <Text style={styles.unit}>
            {/* Espaços fixos: se não couber, o parêntese desce inteiro. */}
            {flexionarUnidade(desejada, unidade)} {`(receita base: ${formatarNumero(base)})`}
          </Text>
        </View>

        <Pressable
          role="button"
          accessibilityLabel="Aumentar quantidade"
          disabled={noMaximo}
          onPress={tocar(escala.aumentar)}
          style={({ pressed }) => [
            styles.round,
            styles.plus,
            noMaximo && styles.disabled,
            pressed && styles.pressed,
          ]}>
          <Plus size={22} strokeWidth={3.5} color={colors.papel} />
        </Pressable>
      </View>

      {invalido && (
        <Text role="alert" style={styles.error}>
          {INVALID_MESSAGE}
        </Text>
      )}

      {!naBase && (
        <Pressable
          role="button"
          onPress={tocar(escala.voltarParaBase)}
          style={({ pressed }) => [styles.reset, pressed && styles.pressed]}>
          <Text style={styles.resetText}>Voltar à receita base</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.md,
    padding: spacing.xl,
    paddingTop: spacing.lg,
    backgroundColor: colors.papel,
    borderWidth: 1,
    borderColor: colors.borda,
    borderRadius: radius.card,
  },
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  question: {
    ...typography.fieldLabel,
    flexShrink: 1,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    color: colors.textoSuave,
  },
  multiplier: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs / 2,
    backgroundColor: colors.salviaClara,
    borderRadius: radius.full,
  },
  multiplierText: {
    ...typography.labelActive,
    color: colors.folhaEscura,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  round: {
    width: ROUND_BUTTON,
    height: ROUND_BUTTON,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
  },
  minus: {
    backgroundColor: colors.miolo,
  },
  plus: {
    backgroundColor: colors.morango,
  },
  disabled: {
    opacity: 0.4,
  },
  pressed: {
    opacity: 0.7,
  },
  amount: {
    flex: 1,
    alignItems: 'center',
  },
  numberTarget: {
    minWidth: 88,
    alignItems: 'center',
  },
  number: {
    ...typography.yieldNumber,
    textAlign: 'center',
    color: colors.chocolate,
  },
  input: {
    minWidth: 120,
    padding: 0,
    borderBottomWidth: 2,
    borderBottomColor: colors.morangoDoce,
  },
  unit: {
    ...typography.fieldLabel,
    textAlign: 'center',
    color: colors.textoSuave,
  },
  error: {
    ...typography.fieldHint,
    textAlign: 'center',
    color: colors.morangoDoce,
  },
  reset: {
    alignSelf: 'center',
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
  },
  resetText: {
    ...typography.fieldLabel,
    textDecorationLine: 'underline',
    color: colors.morangoDoce,
  },
});
