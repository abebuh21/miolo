import { StatusBar } from 'expo-status-bar';
import { Calculator, Check, ChevronLeft, Sun, X } from 'lucide-react-native';
import { type ComponentRef, useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { focarNoAcessivel } from '@/components/accessibility-focus';
import { useToast } from '@/components/toast';
import { quantidadeInicial } from '@/features/bench/desired-quantity';
import { fatorDeEscala } from '@/features/calculator/scale';
import type { Receita } from '@/features/recipes/types';
import { colors, fontFamily, layout, radius, spacing, typography } from '@/theme';

import {
  avancarPreparo,
  comecarPreparo,
  concluirPreparo,
  encerrarPreparo,
  minimizarPreparo,
  obterPreparo,
  retomarPreparo,
  voltarPreparo,
  type VisaoDoPreparo,
} from '../active-prep';
import {
  AVISO_OUTRO_PREPARO,
  AVISO_RECEITA_MUDOU,
  progressoDoPreparo,
  situacaoDoPreparo,
} from '../active-state';
import { ingredientesDaGaveta } from '../drawer-ingredients';
import { toqueLeve } from '../haptics';
import { abrirPronta, irParaEstante, voltarParaBancada } from '../navigation';
import { rotuloDeEscala } from '../scale-label';
import { usePreparoAtivo } from '../use-active-prep';
import { useExitGuard } from '../use-exit-guard';
import { useKeepAwake } from '../use-keep-awake';
import { CookGate } from './cook-gate';
import { ConverterDrawer } from './converter-drawer';
import { ExitModal } from './exit-modal';
import { ProgressBar } from './progress-bar';
import { StepPanel } from './step-panel';

const BOTAO_VOLTAR = 60;

type CookScreenProps = {
  id: number;
  /** Quantidade desejada vinda da rota. */
  quantidade?: string;
};

export function CookScreen({ id, quantidade }: CookScreenProps) {
  return (
    <CookGate id={id} quantidade={quantidade}>
      {(receita) => (
        <Cook
          key={`${receita.id}:${receita.rendimentoQtd}`}
          receita={receita}
          quantidade={quantidadeInicial(quantidade, receita.rendimentoQtd)}
        />
      )}
    </CookGate>
  );
}

/** Começa o preparo desta receita, ou retoma o que já está em andamento. */
function abrirPreparo(receita: Receita, quantidade: string): 'aberto' | 'outra' | 'mudou' {
  const ativo = obterPreparo();
  const situacao = situacaoDoPreparo(ativo, receita.id);

  if (situacao === 'outra') return 'outra';
  if (situacao === 'mesma' && ativo?.versaoDaReceita === receita.atualizadaEm) {
    retomarPreparo();
    return 'aberto';
  }

  if (situacao === 'mesma') encerrarPreparo();
  comecarPreparo({
    receitaId: receita.id,
    titulo: receita.titulo,
    quantidade,
    versaoDaReceita: receita.atualizadaEm,
    passos: receita.passos.map(({ id, titulo, duracaoSeg }) => ({ id, titulo, duracaoSeg })),
  });
  return situacao === 'mesma' ? 'mudou' : 'aberto';
}

function Cook({ receita, quantidade }: { receita: Receita; quantidade: number }) {
  const preparo = usePreparoAtivo();
  const mostrarAviso = useToast();
  const abriu = useRef(false);

  // Abrir a tela não recomeça nada: o preparo mora fora dela, e fechá-la não o encerra.
  useEffect(() => {
    if (abriu.current) return;
    abriu.current = true;

    const resultado = abrirPreparo(receita, String(quantidade));
    if (resultado === 'outra') {
      mostrarAviso(AVISO_OUTRO_PREPARO);
      voltarParaBancada(receita.id, String(quantidade));
    } else if (resultado === 'mudou') {
      mostrarAviso(AVISO_RECEITA_MUDOU);
    }
  }, [receita, quantidade, mostrarAviso]);

  if (!preparo || preparo.receitaId !== receita.id) return <View style={styles.tela} />;
  return <CookTela receita={receita} preparo={preparo} />;
}

function CookTela({ receita, preparo }: { receita: Receita; preparo: VisaoDoPreparo }) {
  const insets = useSafeAreaInsets();
  const { ativo: telaLigada } = useKeepAwake();
  const [saindo, setSaindo] = useState(false);
  const [gavetaAberta, setGavetaAberta] = useState(false);
  const botaoDaCalculadora = useRef<ComponentRef<typeof Pressable>>(null);
  const gavetaEstavaAberta = useRef(false);
  const tituloDoPasso = useRef<ComponentRef<typeof Text>>(null);
  const { atual, total, ehPrimeiro, ehUltimo } = progressoDoPreparo(preparo);
  const parametro = preparo.quantidade;
  const quantidade = quantidadeInicial(parametro, receita.rendimentoQtd);
  const passo = receita.passos[preparo.indice] ?? receita.passos[0];
  const ingredientesDaCalculadora = useMemo(
    () => ingredientesDaGaveta(receita.ingredientes, fatorDeEscala(quantidade, receita.rendimentoQtd)),
    [receita.ingredientes, receita.rendimentoQtd, quantidade],
  );

  const minimizar = () => {
    minimizarPreparo();
    irParaEstante();
  };

  // O voltar do Android minimiza, como o "<". O "X" é que encerra, com confirmação.
  useExitGuard(minimizar, !saindo && !gavetaAberta);

  // Ao fechar a gaveta, o foco do leitor de tela volta ao botão que a abriu.
  useEffect(() => {
    if (gavetaEstavaAberta.current && !gavetaAberta) focarNoAcessivel(botaoDaCalculadora.current);
    gavetaEstavaAberta.current = gavetaAberta;
  }, [gavetaAberta]);

  // Cada passo novo é anunciado pelo leitor de tela, com o foco no título.
  useEffect(() => {
    const espera = setTimeout(() => focarNoAcessivel(tituloDoPasso.current), 150);
    return () => clearTimeout(espera);
  }, [atual]);

  const concluirPasso = () => {
    void toqueLeve();
    if (!avancarPreparo()) return;
    const concluido = concluirPreparo();
    if (concluido) abrirPronta(concluido.receitaId, concluido.quantidade, concluido.duracaoSeg);
  };

  const voltarPasso = () => {
    void toqueLeve();
    voltarPreparo();
  };

  const encerrar = () => {
    encerrarPreparo();
    voltarParaBancada(receita.id, parametro);
  };

  return (
    <View
      style={[
        styles.tela,
        {
          paddingTop: insets.top + spacing.lg,
          paddingBottom: insets.bottom + spacing.lg,
          paddingLeft: insets.left + spacing.xl,
          paddingRight: insets.right + spacing.xl,
        },
      ]}>
      <StatusBar style="light" />
      <View style={styles.coluna}>
        <View style={styles.cabecalho}>
          <Pressable
            role="button"
            accessibilityLabel="Minimizar preparo"
            onPress={minimizar}
            style={({ pressed }) => [styles.botaoRedondo, pressed && styles.pressionado]}>
            <ChevronLeft size={22} strokeWidth={3} color={colors.papel} />
          </Pressable>
          <View style={styles.titulos}>
            <Text numberOfLines={2} style={styles.receita}>
              {receita.titulo}
            </Text>
            <Text numberOfLines={1} style={styles.escala}>
              {rotuloDeEscala({ receita, quantidade })}
            </Text>
          </View>
          <Pressable
            role="button"
            accessibilityLabel="Encerrar preparo"
            onPress={() => setSaindo(true)}
            style={({ pressed }) => [styles.botaoRedondo, pressed && styles.pressionado]}>
            <X size={22} strokeWidth={3} color={colors.papel} />
          </Pressable>
        </View>

        <View style={styles.progresso}>
          <ProgressBar atual={atual} total={total} />
          <View style={styles.linhaDoPasso}>
            <Text accessibilityLiveRegion="polite" style={styles.passo}>
              Passo {atual} de {total}
            </Text>
            {telaLigada && (
              <View style={styles.telaLigada}>
                <Sun size={16} strokeWidth={2.5} color={colors.borda} aria-hidden />
                <Text style={styles.telaLigadaTexto}>Tela sempre ligada</Text>
              </View>
            )}
          </View>
        </View>

        <StepPanel
          key={passo.id}
          tituloRef={tituloDoPasso}
          passo={passo}
          numero={atual}
          avisarSemNotificacao={preparo.avisoSemNotificacaoNoPasso === preparo.indice}
        />

        <View style={styles.rodape}>
          <Pressable
            role="button"
            accessibilityLabel="Passo anterior"
            accessibilityState={{ disabled: ehPrimeiro }}
            disabled={ehPrimeiro}
            onPress={voltarPasso}
            style={({ pressed }) => [
              styles.botaoVoltar,
              ehPrimeiro && styles.desligado,
              pressed && styles.pressionado,
            ]}>
            <ChevronLeft size={26} strokeWidth={3} color={colors.papel} />
          </Pressable>
          <Pressable
            ref={botaoDaCalculadora}
            role="button"
            accessibilityLabel="Abrir o conversor de medidas"
            onPress={() => setGavetaAberta(true)}
            style={({ pressed }) => [styles.botaoVoltar, pressed && styles.pressionado]}>
            <Calculator size={26} strokeWidth={2.75} color={colors.papel} aria-hidden />
          </Pressable>
          <Pressable
            role="button"
            onPress={concluirPasso}
            style={({ pressed }) => [styles.botaoPrincipal, pressed && styles.pressionado]}>
            <Check size={24} strokeWidth={3} color={colors.chocolate} aria-hidden />
            <Text
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.7}
              maxFontSizeMultiplier={1.2}
              style={styles.botaoTexto}>
              {ehUltimo ? 'Concluir receita' : 'Concluí este passo'}
            </Text>
          </Pressable>
        </View>
      </View>

      <ConverterDrawer
        visivel={gavetaAberta}
        ingredientes={ingredientesDaCalculadora}
        onFechar={() => setGavetaAberta(false)}
      />

      <ExitModal
        visivel={saindo}
        atual={atual}
        total={total}
        onContinuar={() => setSaindo(false)}
        onSair={encerrar}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: colors.cacau,
  },
  coluna: {
    flex: 1,
    width: '100%',
    maxWidth: layout.maxContentWidth,
    alignSelf: 'center',
    gap: spacing.lg,
  },
  cabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  botaoRedondo: {
    width: layout.touchTarget,
    height: layout.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: `${colors.papel}24`,
    borderRadius: radius.full,
  },
  titulos: {
    flex: 1,
    alignItems: 'flex-start',
  },
  receita: {
    fontFamily: fontFamily.title,
    fontSize: 22,
    lineHeight: 28,
    textAlign: 'left',
    color: colors.papel,
  },
  escala: {
    fontFamily: fontFamily.bodyBold,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'left',
    color: colors.borda,
  },
  progresso: {
    gap: spacing.sm,
  },
  linhaDoPasso: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  passo: {
    fontFamily: fontFamily.bodyExtraBold,
    fontSize: 18,
    lineHeight: 24,
    color: colors.papel,
  },
  telaLigada: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  telaLigadaTexto: {
    fontFamily: fontFamily.bodyBold,
    fontSize: 12,
    lineHeight: 16,
    color: colors.borda,
  },
  rodape: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  botaoVoltar: {
    width: BOTAO_VOLTAR,
    height: BOTAO_VOLTAR,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: `${colors.papel}24`,
    borderRadius: radius.full,
  },
  botaoPrincipal: {
    flex: 1,
    minHeight: BOTAO_VOLTAR,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.salvia,
    borderRadius: radius.full,
  },
  botaoTexto: {
    ...typography.button,
    fontSize: 17,
    lineHeight: 24,
    flexShrink: 1,
    textAlign: 'center',
    color: colors.chocolate,
  },
  desligado: {
    opacity: 0.4,
  },
  pressionado: {
    opacity: 0.7,
  },
});
