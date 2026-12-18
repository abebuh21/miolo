import { act } from 'react';
import { Keyboard, StyleSheet } from 'react-native';
import { createRoot, type TestInstance } from 'test-renderer';

import type { Passo, Receita } from '@/features/recipes/types';

import { BenchScreen } from '../components/bench-screen';
import { useBenchRecipe } from '../use-bench-recipe';

jest.mock('expo-router', () => ({ DefaultTheme: { colors: {} }, router: { canGoBack: () => false, back: jest.fn(), replace: jest.fn(), push: jest.fn() } }));
jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
}));
jest.mock('react-native-svg', () => {
  const { View } = jest.requireActual('react-native');
  const Vazio = () => <View />;
  return { __esModule: true, default: Vazio, Defs: Vazio, LinearGradient: Vazio, Rect: Vazio, Stop: Vazio };
});
jest.mock('../use-bench-recipe', () => ({ useBenchRecipe: jest.fn() }));
jest.mock('../use-checklist', () => ({ limparMarcacoes: jest.fn() }));
jest.mock('../use-scale', () => ({
  useScale: () => ({ fator: 1, desejada: 8, multiplicador: '×1', naBase: true, definir: jest.fn() }),
}));
jest.mock('../components/bench-header', () => {
  const { View } = jest.requireActual('react-native');
  return { BenchHeader: () => <View testID="cabecalho" /> };
});
jest.mock('../components/yield-card', () => {
  const { View } = jest.requireActual('react-native');
  return { YieldCard: () => <View testID="rendimento" /> };
});
jest.mock('../checklist-section', () => {
  const { View } = jest.requireActual('react-native');
  return { ChecklistSection: () => <View testID="ingredientes" /> };
});
jest.mock('@/features/cook-mode/components/cook-button', () => {
  const { View } = jest.requireActual('react-native');
  return {
    CookButton: ({ desabilitado }: { desabilitado?: boolean }) => (
      <View testID="botao" accessibilityState={{ disabled: !!desabilitado }} />
    ),
  };
});

const passos: Passo[] = [
  { id: 1, posicao: 1, titulo: 'Misture os secos', instrucao: 'Misture tudo.', duracaoSeg: null },
  { id: 2, posicao: 2, titulo: 'Asse', instrucao: 'Asse até dourar.', duracaoSeg: 1500 },
];

function receita(passosDaReceita: Passo[]): Receita {
  return {
    id: 7,
    titulo: 'Pão',
    ingredientes: [],
    passos: passosDaReceita,
    rendimentoQtd: 8,
    rendimentoUnidade: 'pães',
  } as unknown as Receita;
}

async function desenhar(passosDaReceita: Passo[]) {
  jest.mocked(useBenchRecipe).mockReturnValue({
    leitura: { estado: 'pronta', receita: receita(passosDaReceita) },
    tentarDeNovo: jest.fn(),
  } as unknown as ReturnType<typeof useBenchRecipe>);
  const raiz = createRoot();
  await act(async () => raiz.render(<BenchScreen id={7} />));
  return raiz.container;
}

/** A ordem em que as partes aparecem na tela. */
function ordem(tela: TestInstance) {
  const ids = tela
    .queryAll((no) => typeof no.props.testID === 'string' || no.props.role === 'heading')
    .map((no) => (no.props.role === 'heading' ? `título: ${no.children.join('')}` : (no.props.testID as string)));
  return ids;
}

const rolagem = (tela: TestInstance) =>
  tela.queryAll((no) => no.props.automaticallyAdjustKeyboardInsets === true)[0];
const botao = (tela: TestInstance) => tela.queryAll((no) => no.props.testID === 'botao');

describe('BenchScreen: modo de preparo', () => {
  it('mostra ingredientes, depois o modo de preparo, depois o botão Mão na massa', async () => {
    const tela = await desenhar(passos);

    expect(ordem(tela)).toEqual([
      'cabecalho',
      'rendimento',
      'ingredientes',
      'título: Modo de preparo',
      'botao',
    ]);
    expect(tela.queryAll((no) => no.props.testID === 'botao')[0].props.accessibilityState.disabled).toBe(false);
  });

  it('sem passos, só os ingredientes e o botão desabilitado', async () => {
    const tela = await desenhar([]);

    expect(ordem(tela)).toEqual(['cabecalho', 'rendimento', 'ingredientes', 'botao']);
    expect(tela.queryAll((no) => no.props.testID === 'botao')[0].props.accessibilityState.disabled).toBe(true);
  });

  it('o botão Mão na massa fica fixo embaixo, fora da rolagem, mesmo com passos e sem passos', async () => {
    for (const lista of [passos, []]) {
      const tela = await desenhar(lista);

      expect(botao(tela)).toHaveLength(1);
      expect(rolagem(tela).queryAll((no) => no.props.testID === 'botao')).toHaveLength(0);
      expect(rolagem(tela).queryAll((no) => no.props.testID === 'ingredientes')).toHaveLength(1);
    }
  });

  it('o rodapé flutua embaixo, sem cor de fundo', async () => {
    const tela = await desenhar(passos);

    const rodape = tela
      .queryAll((no) => no.queryAll((n) => n.props.testID === 'botao').length === 1)
      .filter((no) => StyleSheet.flatten(no.props.style)?.position === 'absolute')[0];
    const estilo = StyleSheet.flatten(rodape.props.style);
    expect(estilo.bottom).toBe(0);
    expect(estilo.backgroundColor).toBeUndefined();
  });

  it('o botão some enquanto o teclado está aberto e volta quando ele fecha', async () => {
    const ouvintes: Record<string, () => void> = {};
    jest.spyOn(Keyboard, 'addListener').mockImplementation(((evento: string, ouvinte: () => void) => {
      ouvintes[evento] = ouvinte;
      return { remove: jest.fn() };
    }) as unknown as typeof Keyboard.addListener);
    const tela = await desenhar(passos);
    expect(botao(tela)).toHaveLength(1);

    await act(async () => ouvintes.keyboardDidShow());
    expect(botao(tela)).toHaveLength(0);

    await act(async () => ouvintes.keyboardDidHide());
    expect(botao(tela)).toHaveLength(1);
  });
});
