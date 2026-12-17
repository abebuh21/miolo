import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator,ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { Receita } from '@/features/recipes/types';
import { colors, layout, spacing } from '@/theme';

import { CookButton } from '@/features/cook-mode/components/cook-button';

import { ChecklistSection } from '../checklist-section';
import { ReverseCalculatorSheet } from '../reverse-calculator-sheet';
import { useBenchRecipe } from '../use-bench-recipe';
import { MODO_INICIAL, type ModoDeMedida } from '../measure-mode';
import { limparMarcacoes } from '../use-checklist';
import { useScale } from '../use-scale';
import { BenchHeader } from './bench-header';
import { BenchMessage } from './bench-message';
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
    <Screen>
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
      <CookButton
        receitaId={receita.id}
        ingredientes={receita.ingredientes}
        quantidade={escala.desejada}
        desabilitado={receita.passos.length === 0}
      />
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

function Screen({ children, centered }: { children: React.ReactNode; centered?: boolean }) {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.screen}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
      contentContainerStyle={[
        styles.content,
        centered && styles.centered,
        {
          paddingTop: insets.top + spacing.xl,
          paddingBottom: insets.bottom + spacing.xxxl,
          paddingLeft: insets.left + spacing.xl,
          paddingRight: insets.right + spacing.xl,
        },
      ]}>
      <View style={styles.column}>{children}</View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.creme,
  },
  content: {
    flexGrow: 1,
  },
  centered: {
    justifyContent: 'center',
  },
  column: {
    width: '100%',
    maxWidth: layout.maxContentWidth,
    alignSelf: 'center',
    gap: spacing.xl,
  },
});
