import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '@/theme';

import { SwapIcon } from './swap-icon';
import type { Troca } from './types';

/** Troca por espaço inseparável o que não pode quebrar de linha: "100 g", "col. (sopa)". */
const semQuebraFeia = (texto: string) =>
  texto
    .replace(/([\d¼½¾⅓⅔]) (?=(?:g|ml|min|col\.|colher|colheres|xícara|°C)(?![a-zà-ú]))/g, '$1 ')
    .replace(/(col\.|colher|colheres) \(/g, '$1 (')
    // Intervalos como "1–2" ficam na mesma linha.
    .replace(/(\d)–(\d)/g, '$1⁠–⁠$2');

/** Abreviações e símbolos que o leitor de tela leria mal: "≈ 50 g", "col. (sopa)". */
const porExtenso = (texto: string) =>
  texto
    .replace(/≈\s*/g, 'cerca de ')
    .replace(/(\d) g\b/g, '$1 gramas')
    .replace(/(\d) ml\b/g, '$1 mililitros')
    .replace(/col\. \((sopa|chá)\)/g, 'colher de $1')
    .replace(/(\d) min\b/g, '$1 minutos');

export function SwapCard({ item }: { item: Troca }) {
  const { slug, nome, referencia, trocas } = item;
  const rotulo = porExtenso(
    `${nome}, ${referencia}. Troque por: ` +
      trocas.map(({ troca, dica }) => `${troca}. ${dica}`).join(' Ou: '),
  );

  return (
    <View accessible accessibilityLabel={rotulo} role="group" style={styles.card}>
      <View style={styles.header}>
        <SwapIcon slug={slug} tamanho={44} />
        <View style={styles.heading}>
          <Text style={styles.name}>{nome}</Text>
          <Text style={styles.reference}>{referencia}</Text>
        </View>
      </View>
      {trocas.map(({ troca, dica }, i) => (
        // Como no protótipo, as opções alternam entre verde e creme.
        <View key={troca} style={[styles.option, i % 2 === 0 ? styles.green : styles.cream]}>
          <Text style={styles.swap}>{semQuebraFeia(troca)}</Text>
          <Text style={[styles.tip, i % 2 === 0 ? styles.greenTip : styles.creamTip]}>{dica}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.sm,
    padding: spacing.md,
    backgroundColor: colors.papel,
    borderWidth: 1,
    borderColor: colors.borda,
    borderRadius: radius.card,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  heading: {
    flex: 1,
  },
  name: {
    ...typography.cardTitle,
    fontSize: 21,
    lineHeight: 27,
    color: colors.chocolate,
  },
  reference: {
    ...typography.fieldHint,
    lineHeight: 18,
    color: colors.textoSuave,
  },
  option: {
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 16,
  },
  green: {
    backgroundColor: colors.salviaClara,
  },
  cream: {
    backgroundColor: colors.miolo,
  },
  swap: {
    ...typography.tab,
    lineHeight: 21,
    color: colors.chocolate,
  },
  tip: {
    ...typography.fieldHint,
    lineHeight: 18,
  },
  greenTip: {
    color: colors.folhaEscura,
  },
  creamTip: {
    color: colors.textoSuave,
  },
});
