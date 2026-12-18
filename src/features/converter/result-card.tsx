import { StyleSheet, Text, View } from 'react-native';

import { colors, fontFamily, spacing, typography } from '@/theme';

import type { Caixa, VistaDoConversor } from './calculate';
import { Cartao } from './card';
import { ESPACO_ENTRE_CARDS, PADDING_VERTICAL_DA_CAIXA, RAIO_DA_CAIXA } from './layout';
import { useTextoAdiado } from './use-delayed-text';

const AUMENTO_MAXIMO_DA_FONTE = 1.3;

/** Quanto tempo sem digitar até o leitor de tela anunciar o resultado. */
export const ATRASO_DO_ANUNCIO_MS = 700;

type ResultCardProps = {
  vista: Pick<VistaDoConversor, 'caixas' | 'aviso' | 'falado'>;
  /** Sem o cartão e sem o título "EQUIVALE A": só as quatro caixas. */
  plano?: boolean;
};

/** "Equivale a": as quatro caixas. O leitor de tela lê uma frase só, e só quando o resultado assenta. */
export function ResultCard({ vista, plano }: ResultCardProps) {
  const anunciado = useTextoAdiado(vista.falado, ATRASO_DO_ANUNCIO_MS);
  const [sopa, cha, xicara, quarta] = vista.caixas;

  return (
    <Cartao plano={plano} style={styles.cartao}>
      {!plano && (
        <Text role="heading" style={styles.titulo}>
          EQUIVALE A
        </Text>
      )}
      <View
        accessible
        accessibilityRole="summary"
        accessibilityLabel={anunciado}
        accessibilityLiveRegion="polite"
        style={styles.grupo}>
        <View style={styles.linha}>
          <Resposta caixa={sopa} />
          <Resposta caixa={cha} />
        </View>
        <View style={styles.linha}>
          <Resposta caixa={xicara} />
          <Resposta caixa={quarta} />
        </View>
        {vista.aviso ? <Text style={styles.aviso}>{vista.aviso}</Text> : null}
      </View>
    </Cartao>
  );
}

function Resposta({ caixa }: { caixa: Caixa }) {
  return (
    <View style={styles.resposta}>
      <Text maxFontSizeMultiplier={AUMENTO_MAXIMO_DA_FONTE} style={styles.rotulo}>
        {caixa.rotulo}
      </Text>
      <Text maxFontSizeMultiplier={AUMENTO_MAXIMO_DA_FONTE} style={styles.valor}>
        {caixa.valor}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  cartao: {
    gap: ESPACO_ENTRE_CARDS,
  },
  titulo: {
    ...typography.counter,
    color: colors.folhaEscura,
  },
  grupo: {
    gap: spacing.md,
  },
  linha: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  resposta: {
    flex: 1,
    minWidth: 0,
    gap: spacing.xs + 2,
    paddingHorizontal: spacing.lg,
    paddingVertical: PADDING_VERTICAL_DA_CAIXA,
    backgroundColor: colors.salviaClara,
    borderRadius: RAIO_DA_CAIXA,
  },
  rotulo: {
    fontFamily: fontFamily.bodyBold,
    fontSize: 13,
    lineHeight: 18,
    color: colors.folhaEscura,
  },
  valor: {
    ...typography.quantityInput,
    lineHeight: 30,
    color: colors.chocolate,
  },
  aviso: {
    ...typography.fieldHint,
    color: colors.textoMedio,
  },
});
