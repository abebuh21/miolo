import { Coffee } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { converter } from '@/features/measures/convert';
import { formatarMedida } from '@/features/measures/format';
import { descreverMedida } from '@/features/measures/spoken';
import { ML_POR_UNIDADE } from '@/features/measures/units';
import { colors, fontFamily, radius, spacing } from '@/theme';

import { TRACO } from './calculate';
import { Cartao } from './card';
import { IngredientIcon } from './ingredient-icon';
import { nomeParaExibir } from './ingredient-list';

const ICONE_DO_CABECALHO = 44;
const ICONE_DA_LINHA = 40;
const AUMENTO_MAXIMO_DA_FONTE = 1.3;

/** Os ingredientes da referência rápida. Os pesos saem da tabela de densidades, não daqui. */
const INGREDIENTES_DA_REFERENCIA = ['farinha de trigo', 'açúcar refinado', 'manteiga', 'leite'];

type Linha = { nome: string; peso: string; falado: string };

function montarLinhas(): Linha[] {
  return INGREDIENTES_DA_REFERENCIA.map((ingrediente) => {
    const resultado = converter({ valor: 1, unidade: 'xícara', ingrediente });
    const quarta = resultado.tipo === 'convertido' ? resultado.quarta : null;
    const nome = nomeParaExibir(ingrediente);
    return {
      nome,
      peso: quarta ? formatarMedida(quarta.valor, quarta.unidade, { aproximado: true }) : TRACO,
      falado: quarta
        ? `${nome}: ${descreverMedida(quarta.valor, quarta.unidade, { aproximado: true })}`
        : `${nome}: sem peso`,
    };
  });
}

const LINHAS = montarLinhas();

/** "1 xícara (240 ml) equivale a": o peso de uma xícara de alguns ingredientes comuns. */
export function QuickReference() {
  return (
    <Cartao style={styles.cartao}>
      <View style={styles.cabecalho}>
        <View style={styles.iconeDoCabecalho} aria-hidden>
          <Coffee size={26} strokeWidth={2.75} color={colors.morangoDoce} />
        </View>
        <View style={styles.textos}>
          <Text
            role="heading"
            maxFontSizeMultiplier={AUMENTO_MAXIMO_DA_FONTE}
            style={styles.titulo}>
            Referência rápida
          </Text>
          <Text maxFontSizeMultiplier={AUMENTO_MAXIMO_DA_FONTE} style={styles.subtitulo}>
            {`1 xícara (${ML_POR_UNIDADE['xícara']} ml) equivale a`}
          </Text>
        </View>
      </View>
      <View>
        {LINHAS.map(({ nome, peso, falado }, indice) => (
          <View
            key={nome}
            accessible
            accessibilityLabel={falado}
            style={[styles.linha, indice > 0 && styles.divisor]}>
            <IngredientIcon nome={nome} tamanho={ICONE_DA_LINHA} fundo={colors.miolo} />
            <Text maxFontSizeMultiplier={AUMENTO_MAXIMO_DA_FONTE} style={styles.nome}>
              {nome}
            </Text>
            <Text maxFontSizeMultiplier={AUMENTO_MAXIMO_DA_FONTE} style={styles.peso}>
              {peso}
            </Text>
          </View>
        ))}
      </View>
    </Cartao>
  );
}

const styles = StyleSheet.create({
  cartao: {
    gap: spacing.lg,
  },
  cabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  iconeDoCabecalho: {
    width: ICONE_DO_CABECALHO,
    height: ICONE_DO_CABECALHO,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.morangoClaro,
    borderRadius: radius.full,
  },
  textos: {
    flex: 1,
    minWidth: 0,
  },
  titulo: {
    fontFamily: fontFamily.title,
    fontSize: 21,
    lineHeight: 28,
    color: colors.chocolate,
  },
  subtitulo: {
    fontFamily: fontFamily.bodyBold,
    fontSize: 13,
    lineHeight: 18,
    color: colors.textoSuave,
  },
  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.sm,
  },
  divisor: {
    borderTopWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.borda,
  },
  nome: {
    flex: 1,
    minWidth: 0,
    fontFamily: fontFamily.bodyExtraBold,
    fontSize: 16,
    lineHeight: 22,
    color: colors.chocolate,
  },
  peso: {
    fontFamily: fontFamily.bodyExtraBold,
    fontSize: 18,
    lineHeight: 24,
    color: colors.chocolate,
  },
});
