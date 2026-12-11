import { StatusBar } from 'expo-status-bar';
import { Check, ChevronLeft, Sun, X } from 'lucide-react-native';
import { type ComponentRef, useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { focarNoAcessivel } from '@/components/accessibility-focus';
import { quantidadeInicial } from '@/features/bench/desired-quantity';
import type { Receita } from '@/features/recipes/types';
import { colors, fontFamily, layout, radius, spacing, typography } from '@/theme';

import { limparMarcacoes } from '@/features/bench/use-checklist';
import { toqueLeve } from '../haptics';
import { abrirPronta, voltarParaBancada } from '../navigation';
import { rotuloDeEscala } from '../scale-label';
import { configurarNotificacoes } from '../timer-notifications';
import { useCookSession } from '../use-cook-session';
import { useExitGuard } from '../use-exit-guard';
import { useKeepAwake } from '../use-keep-awake';
import { CookGate } from './cook-gate';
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

function Cook({ receita, quantidade }: { receita: Receita; quantidade: number }) {
  const insets = useSafeAreaInsets();
  const sessao = useCookSession(receita.passos);
  const [inicio] = useState(() => Date.now());
  const { ativo: telaLigada } = useKeepAwake();
  const [saindo, setSaindo] = useState(false);
  const [aviso, setAviso] = useState<{ passo: number | null; mostrado: boolean }>({
    passo: null,
    mostrado: false,
  });
  const tituloDoPasso = useRef<ComponentRef<typeof Text>>(null);
  const { atual, total, ehPrimeiro, ehUltimo } = sessao.progresso;
  const parametro = String(quantidade);

  useExitGuard(() => setSaindo(true));

  useEffect(() => {
    void configurarNotificacoes();
  }, []);

  // O aviso de notificações desligadas aparece uma vez por preparo, no passo em que foi percebido.
  const avisarSemNotificacao = () =>
    setAviso((anterior) => (anterior.mostrado ? anterior : { passo: atual, mostrado: true }));

  // Cada passo novo é anunciado pelo leitor de tela, com o foco no título.
  useEffect(() => {
    const espera = setTimeout(() => focarNoAcessivel(tituloDoPasso.current), 150);
    return () => clearTimeout(espera);
  }, [atual]);

  const concluirPasso = () => {
    void toqueLeve();
    if (!sessao.avancar()) return;
    limparMarcacoes(receita.id);
    abrirPronta(receita.id, parametro, Math.round((Date.now() - inicio) / 1000));
  };

  const voltarPasso = () => {
    void toqueLeve();
    sessao.voltar();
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
            accessibilityLabel="Sair do preparo"
            onPress={() => setSaindo(true)}
            style={({ pressed }) => [styles.botaoX, pressed && styles.pressionado]}>
            <X size={22} strokeWidth={3} color={colors.papel} />
          </Pressable>
          <View style={styles.titulos}>
            <Text numberOfLines={2} style={styles.receita}>
              {receita.titulo}
            </Text>
            <Text numberOfLines={1} style={styles.escala}>
              {rotuloDeEscala({ receita, quantidade })}
            </Text>
          </View>
          <View style={styles.botaoX} aria-hidden />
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
          key={sessao.passoAtual.id}
          tituloRef={tituloDoPasso}
          passo={sessao.passoAtual}
          numero={atual}
          avisarSemNotificacao={aviso.passo === atual}
          aoNegarPermissao={avisarSemNotificacao}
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
            role="button"
            onPress={concluirPasso}
            style={({ pressed }) => [styles.botaoPrincipal, pressed && styles.pressionado]}>
            <Check size={24} strokeWidth={3} color={colors.chocolate} aria-hidden />
            <Text style={styles.botaoTexto}>{ehUltimo ? 'Concluir receita' : 'Concluí este passo'}</Text>
          </Pressable>
        </View>
      </View>

      <ExitModal
        visivel={saindo}
        atual={atual}
        total={total}
        onContinuar={() => setSaindo(false)}
        onSair={() => voltarParaBancada(receita.id, parametro)}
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
  botaoX: {
    width: layout.touchTarget,
    height: layout.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: `${colors.papel}24`,
    borderRadius: radius.full,
  },
  titulos: {
    flex: 1,
    alignItems: 'center',
  },
  receita: {
    fontFamily: fontFamily.title,
    fontSize: 22,
    lineHeight: 28,
    textAlign: 'center',
    color: colors.papel,
  },
  escala: {
    fontFamily: fontFamily.bodyBold,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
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
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.salvia,
    borderRadius: radius.full,
  },
  botaoTexto: {
    ...typography.button,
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
