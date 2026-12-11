import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { MascoteComemorando } from '@/components/mascote-comemorando';
import { quantidadeInicial } from '@/features/bench/desired-quantity';
import type { Receita } from '@/features/recipes/types';
import { colors, fontFamily, layout, radius, spacing } from '@/theme';

import { toqueDeSucesso } from '../haptics';
import { irParaEstante, voltarParaBancada } from '../navigation';
import { frasePronta, montarResumo } from '../summary';
import { useExitGuard } from '../use-exit-guard';
import { CookGate } from './cook-gate';
import { Confete } from '../confete';

const MASCOTE = 360;
const HALO_EXTERNO = 360;
const HALO_INTERNO = 290;
const AREA_DO_MASCOTE = 240;

type DoneScreenProps = {
  id: number;
  quantidade?: string;
  /** Segundos que o preparo levou, vindos da rota. */
  duracaoSeg?: string;
};

export function DoneScreen({ id, quantidade, duracaoSeg }: DoneScreenProps) {
  return (
    <CookGate id={id} quantidade={quantidade}>
      {(receita) => (
        <Done
          receita={receita}
          quantidade={quantidadeInicial(quantidade, receita.rendimentoQtd)}
          duracaoSeg={duracaoSeg === undefined ? null : Number(duracaoSeg)}
        />
      )}
    </CookGate>
  );
}

function Done({
  receita,
  quantidade,
  duracaoSeg,
}: {
  receita: Receita;
  quantidade: number;
  duracaoSeg: number | null;
}) {
  const insets = useSafeAreaInsets();
  const reduzir = useReducedMotion();
  const entrada = useSharedValue(reduzir ? 1 : 0);
  const resumo = montarResumo({
    receita,
    quantidade,
    duracaoSeg: Number.isFinite(duracaoSeg) ? duracaoSeg : null,
  });
  const parametro = String(quantidade);

  useExitGuard(irParaEstante);

  useEffect(() => {
    void toqueDeSucesso();
    if (reduzir) return;
    entrada.value = withSpring(1, { damping: 12, stiffness: 110 });
  }, [reduzir, entrada]);

  const estiloDoMascote = useAnimatedStyle(() => ({
    opacity: withTiming(entrada.value > 0 ? 1 : 0, { duration: 250 }),
    transform: [{ scale: 0.75 + entrada.value * 0.25 }],
  }));

  const descricao = [
    `Rendimento: ${resumo.rendimentoValor} ${resumo.rendimentoUnidade}`,
    `${resumo.passosConcluidos} passos`,
    resumo.tempoTotal ? `tempo total: ${resumo.tempoTotal}` : null,
  ]
    .filter(Boolean)
    .join(', ');

  return (
    <View style={styles.tela}>
      <StatusBar style="dark" />
      <Confete />
      <ScrollView
        contentContainerStyle={[
          styles.conteudo,
          {
            paddingTop: insets.top + 96,
            paddingBottom: insets.bottom + spacing.xxxl + spacing.sm,
            paddingLeft: insets.left + spacing.xl,
            paddingRight: insets.right + spacing.xl,
          },
        ]}>
        <View style={styles.coluna}>
          <View style={styles.areaDoMascote} aria-hidden>
            <View style={[styles.halo, styles.haloExterno]} />
            <View style={[styles.halo, styles.haloInterno]} />
            <Animated.View style={[styles.mascote, estiloDoMascote]}>
              <MascoteComemorando tamanho={MASCOTE} />
            </Animated.View>
          </View>

          <View style={styles.textos}>
            <Text role="heading" style={styles.titulo}>
              Receita pronta!
            </Text>
            <Text style={styles.subtitulo}>{frasePronta(receita.titulo)}</Text>
          </View>

          <View accessible accessibilityLabel={descricao} style={styles.resumo}>
            <Coluna valor={resumo.rendimentoValor} rotulo={resumo.rendimentoUnidade} />
            <View style={styles.divisor} />
            <Coluna valor={resumo.passosConcluidos} rotulo="passos" />
            {resumo.tempoTotal && (
              <>
                <View style={styles.divisor} />
                <Coluna valor={resumo.tempoTotal} rotulo="tempo total" />
              </>
            )}
          </View>

          <View style={styles.botoes}>
            <Pressable
              role="button"
              onPress={irParaEstante}
              style={({ pressed }) => [styles.botao, styles.primario, pressed && styles.pressionado]}>
              <Text style={[styles.botaoTexto, styles.primarioTexto]}>Voltar para a estante</Text>
            </Pressable>
            <Pressable
              role="button"
              onPress={() => voltarParaBancada(receita.id, parametro)}
              style={({ pressed }) => [
                styles.botao,
                styles.secundario,
                pressed && styles.pressionado,
              ]}>
              <Text style={styles.botaoTexto}>Ver receita</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

function Coluna({ valor, rotulo }: { valor: string; rotulo: string }) {
  return (
    <View style={styles.colunaDoResumo}>
      <Text style={styles.valor}>{valor}</Text>
      <Text style={styles.rotulo}>{rotulo}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: colors.creme,
  },
  conteudo: {
    flexGrow: 1,
  },
  coluna: {
    flex: 1,
    width: '100%',
    maxWidth: layout.maxContentWidth,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.xl,
  },
  areaDoMascote: {
    width: MASCOTE,
    maxWidth: '100%',
    height: AREA_DO_MASCOTE,
    alignItems: 'center',
  },
  halo: {
    position: 'absolute',
    backgroundColor: colors.morangoClaro,
    borderRadius: radius.full,
  },
  haloExterno: {
    width: HALO_EXTERNO,
    height: HALO_EXTERNO,
    top: 120 - HALO_EXTERNO / 2,
    opacity: 0.35,
  },
  haloInterno: {
    width: HALO_INTERNO,
    height: HALO_INTERNO,
    top: 120 - HALO_INTERNO / 2,
    opacity: 0.7,
  },
  mascote: {
    position: 'absolute',
    top: -40,
  },
  textos: {
    alignItems: 'center',
    gap: spacing.sm,
  },
  titulo: {
    fontFamily: fontFamily.title,
    fontSize: 40,
    lineHeight: 48,
    textAlign: 'center',
    color: colors.morangoDoce,
  },
  subtitulo: {
    maxWidth: 300,
    fontFamily: fontFamily.bodySemiBold,
    fontSize: 17,
    lineHeight: 25,
    textAlign: 'center',
    color: colors.textoSuave,
  },
  resumo: {
    alignSelf: 'stretch',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.papel,
    borderWidth: 2,
    borderColor: colors.borda,
    borderRadius: 22,
  },
  colunaDoResumo: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  divisor: {
    width: 2,
    height: 48,
    backgroundColor: colors.borda,
  },
  valor: {
    fontFamily: fontFamily.title,
    fontSize: 26,
    lineHeight: 34,
    textAlign: 'center',
    color: colors.chocolate,
  },
  rotulo: {
    fontFamily: fontFamily.bodyBold,
    fontSize: 13,
    lineHeight: 18,
    textAlign: 'center',
    color: colors.textoSuave,
  },
  botoes: {
    alignSelf: 'stretch',
    gap: spacing.md,
  },
  botao: {
    minHeight: layout.touchTarget + 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: 14,
    borderRadius: radius.button,
  },
  primario: {
    backgroundColor: colors.morangoDoce,
  },
  secundario: {
    backgroundColor: colors.papel,
    borderWidth: 2.5,
    borderColor: colors.borda,
  },
  botaoTexto: {
    fontFamily: fontFamily.bodyExtraBold,
    fontSize: 17,
    lineHeight: 24,
    textAlign: 'center',
    color: colors.chocolate,
  },
  primarioTexto: {
    color: colors.papel,
  },
  pressionado: {
    opacity: 0.7,
  },
});
