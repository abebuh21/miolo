import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { Receita } from '@/features/recipes/types';
import { colors, layout, spacing } from '@/theme';

import { CookButton } from '@/features/cook-mode/components/cook-button';

import { ChecklistSection } from '../checklist-section';
import { ReverseCalculatorSheet } from '../reverse-calculator-sheet';
import { StepsSection } from '../steps-section';
import { useBenchRecipe } from '../use-bench-recipe';
import { useKeyboardVisible } from '../use-keyboard-visible';
import { MODO_INICIAL, type ModoDeMedida } from '../measure-mode';
import { limparMarcacoes } from '../use-checklist';
import { useScale } from '../use-scale';
import { BenchHeader } from './bench-header';
import { BenchMessage } from './bench-message';
import { FooterFade } from './footer-fade';
import { YieldCard } from './yield-card';

const voltar = () => {
  if (router.canGoBack()) router.back();
  else router.replace('/');
};

const MENSAGENS = {
  inexistente: {
    titulo: 'Receita não encontrada',
    texto: 'Ela pode ter sido apagada. Volte e escolha outra receita.',
  },
  lixeira: {
    titulo: 'Esta receita está na lixeira',
    texto: 'Para preparar, ela precisa ser restaurada primeiro.',
  },
};

type BenchScreenProps = {
  id: number;
  /** Quantidade desejada vinda da rota. */
  quantidade?: string;
};

export function BenchScreen({ id, quantidade }: BenchScreenProps) {
  const { leitura, tentarDeNovo } = useBenchRecipe(id);

  if (leitura.estado === 'pronta') {
    const { receita } = leitura;
    // Se a edição mudar o rendimento base, a escala recomeça.
    return (
      <Bench
        key={`${receita.id}:${receita.rendimentoQtd}`}
        receita={receita}
        quantidade={quantidade}
      />
    );
  }

  return (
    <Screen centered>
      {leitura.estado === 'carregando' ? (
        <ActivityIndicator
          size="large"
          color={colors.morangoDoce}
          accessibilityLabel="Carregando receita"
        />
      ) : leitura.estado === 'falha' ? (
        <BenchMessage
          titulo="Não deu para abrir a receita"
          texto="O app não conseguiu ler os dados guardados no aparelho."
          acao={{ rotulo: 'Tentar de novo', onPress: tentarDeNovo }}
          alternativa={{ rotulo: 'Voltar', onPress: voltar }}
        />
      ) : (
        <BenchMessage {...MENSAGENS[leitura.estado]} acao={{ rotulo: 'Voltar', onPress: voltar }} />
      )}
    </Screen>
  );
}

function Bench({ receita, quantidade }: { receita: Receita; quantidade?: string }) {
  const escala = useScale(receita.rendimentoQtd, quantidade);
  // Vale só enquanto esta Bancada está aberta: nada é lembrado entre receitas nem aberturas.
  const [modo, setModo] = useState<ModoDeMedida>(MODO_INICIAL);
  const [calculandoId, setCalculandoId] = useState<number | null>(null);
  const calculando = receita.ingredientes.find((i) => i.id === calculandoId);
  const fecharCalculo = () => setCalculandoId(null);

  // Sair da receita zera a lista. O preparo abre por cima da Bancada, então ela continua montada.
  useEffect(() => () => limparMarcacoes(receita.id), [receita.id]);

  return (
    <Screen
      footer={
        <CookButton
          receitaId={receita.id}
          titulo={receita.titulo}
          ingredientes={receita.ingredientes}
          quantidade={escala.desejada}
          desabilitado={receita.passos.length === 0}
        />
      }>
      <BenchHeader
        receita={receita}
        onVoltar={voltar}
        onEditar={() =>
          router.push({ pathname: '/receita/[id]/editar', params: { id: String(receita.id) } })
        }
      />
      <YieldCard escala={escala} base={receita.rendimentoQtd} unidade={receita.rendimentoUnidade} />
      <ChecklistSection
        receitaId={receita.id}
        ingredientes={receita.ingredientes}
        fator={escala.fator}
        modo={modo}
        onMudarModo={setModo}
        onCalcular={setCalculandoId}
      />
      <StepsSection passos={receita.passos} />
      {calculando && (
        <ReverseCalculatorSheet
          receita={receita}
          ingrediente={calculando}
          onAplicar={(rendimento) => {
            escala.definir(rendimento);
            fecharCalculo();
          }}
          onFechar={fecharCalculo}
        />
      )}
    </Screen>
  );
}

type ScreenProps = {
  children: React.ReactNode;
  centered?: boolean;
  /** Fica fixo na parte de baixo, com fundo transparente, sobre o fim da rolagem. Some com o teclado aberto. */
  footer?: React.ReactNode;
};

function Screen({ children, centered, footer }: ScreenProps) {
  const insets = useSafeAreaInsets();
  const tecladoAberto = useKeyboardVisible();
  const comRodape = footer !== undefined && !tecladoAberto;
  // O rodapé flutua sobre a rolagem; o fim da lista reserva o espaço dele.
  const [alturaDoRodape, setAlturaDoRodape] = useState(0);

  return (
    <View style={styles.screen}>
      <ScrollView
        style={styles.scroll}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
        contentContainerStyle={[
          styles.content,
          centered && styles.centered,
          {
            paddingTop: insets.top + spacing.xl,
            paddingBottom: comRodape
              ? alturaDoRodape + spacing.xl
              : insets.bottom + spacing.xxxl,
            paddingLeft: insets.left + spacing.xl,
            paddingRight: insets.right + spacing.xl,
          },
        ]}>
        <View style={styles.column}>{children}</View>
      </ScrollView>
      {comRodape && (
        <View
          onLayout={({ nativeEvent }) => setAlturaDoRodape(nativeEvent.layout.height)}
          pointerEvents="box-none"
          style={[
            styles.footer,
            {
              paddingBottom: insets.bottom + spacing.md,
              paddingLeft: insets.left + spacing.xl,
              paddingRight: insets.right + spacing.xl,
            },
          ]}>
          <FooterFade />
          <View style={styles.footerContent}>{footer}</View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.creme,
  },
  scroll: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
  },
  centered: {
    justifyContent: 'center',
  },
  // Sem fundo sólido: a lista rola por trás e some num degradê da cor da tela, por isso o rodapé
  // começa um pouco acima do botão.
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingTop: spacing.xxxl,
  },
  footerContent: {
    width: '100%',
    maxWidth: layout.maxContentWidth,
    alignSelf: 'center',
  },
  column: {
    width: '100%',
    maxWidth: layout.maxContentWidth,
    alignSelf: 'center',
    gap: spacing.xl,
  },
});
