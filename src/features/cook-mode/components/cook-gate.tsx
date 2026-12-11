import { router } from 'expo-router';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BenchMessage } from '@/features/bench/components/bench-message';
import { useBenchRecipe } from '@/features/bench/use-bench-recipe';
import type { Receita } from '@/features/recipes/types';
import { colors, spacing } from '@/theme';

import { voltarParaBancada } from '../navigation';

const sairDaTela = () => {
  if (router.canGoBack()) router.back();
  else router.replace('/');
};

type CookGateProps = {
  id: number;
  quantidade?: string;
  children: (receita: Receita) => React.ReactNode;
};

/** Lê a receita e cuida dos casos em que não dá para preparar: carregando, falha, sem passos. */
export function CookGate({ id, quantidade, children }: CookGateProps) {
  const { leitura, tentarDeNovo } = useBenchRecipe(id);
  const insets = useSafeAreaInsets();

  if (leitura.estado === 'pronta' && leitura.receita.passos.length > 0) {
    return <>{children(leitura.receita)}</>;
  }

  return (
    <View
      style={[
        styles.tela,
        { paddingTop: insets.top, paddingBottom: insets.bottom },
      ]}>
      {leitura.estado === 'carregando' ? (
        <ActivityIndicator
          size="large"
          color={colors.morangoDoce}
          accessibilityLabel="Carregando receita"
        />
      ) : leitura.estado === 'pronta' ? (
        <BenchMessage
          titulo="Esta receita ainda não tem passos"
          texto="Adicione os passos na receita para preparar com o modo Mão na massa."
          acao={{
            rotulo: 'Voltar para a Bancada',
            onPress: () => voltarParaBancada(id, quantidade),
          }}
        />
      ) : leitura.estado === 'falha' ? (
        <BenchMessage
          titulo="Não deu para abrir a receita"
          texto="O app não conseguiu ler os dados guardados no aparelho."
          acao={{ rotulo: 'Tentar de novo', onPress: tentarDeNovo }}
          alternativa={{ rotulo: 'Voltar', onPress: sairDaTela }}
        />
      ) : (
        <BenchMessage
          titulo={
            leitura.estado === 'lixeira' ? 'Esta receita está na lixeira' : 'Receita não encontrada'
          }
          texto={
            leitura.estado === 'lixeira'
              ? 'Para preparar, ela precisa ser restaurada primeiro.'
              : 'Ela pode ter sido apagada. Volte e escolha outra receita.'
          }
          acao={{ rotulo: 'Voltar', onPress: sairDaTela }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: colors.creme,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
});

