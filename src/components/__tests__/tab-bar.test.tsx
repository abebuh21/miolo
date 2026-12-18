import { BottomTabBarHeightCallbackContext, type BottomTabBarProps } from 'expo-router/js-tabs';
import { act } from 'react';
import { Keyboard, StyleSheet, Text } from 'react-native';
import { createRoot, type TestInstance } from 'test-renderer';

import { TabBar } from '../tab-bar';

const mockPush = jest.fn();

jest.mock('expo-router', () => ({
  DefaultTheme: { colors: {} },
  router: { push: (rota: string) => mockPush(rota) },
}));
jest.mock('react-native-svg', () => {
  const { View } = jest.requireActual('react-native');
  const Vazio = () => <View />;
  return { __esModule: true, default: Vazio, Defs: Vazio, LinearGradient: Vazio, Path: Vazio, Rect: Vazio, Stop: Vazio };
});

const ABAS = [
  { key: 'index', name: 'index', titulo: 'Estante' },
  { key: 'trocas', name: 'trocas', titulo: 'Trocas' },
  { key: 'calculadora', name: 'calculadora', titulo: 'Calculadora' },
  { key: 'perfil', name: 'perfil', titulo: 'Perfil' },
];

const navigateToTab = jest.fn();
const emit = jest.fn(() => ({ defaultPrevented: false }));

function props(ativa: number): BottomTabBarProps {
  return {
    state: { index: ativa, routes: ABAS.map(({ key, name }) => ({ key, name })) },
    descriptors: Object.fromEntries(
      ABAS.map((a) => [a.key, { options: { title: a.titulo, tabBarIcon: () => null } }]),
    ),
    emitter: { emit },
    navigateToTab,
    insets: { top: 0, right: 0, bottom: 0, left: 0 },
  } as unknown as BottomTabBarProps;
}

async function desenhar(
  ativa = 0,
  informarAltura?: (altura: number) => void,
  acima?: React.ReactNode,
): Promise<TestInstance> {
  const raiz = createRoot();
  await act(async () =>
    raiz.render(
      <BottomTabBarHeightCallbackContext.Provider value={informarAltura}>
        <TabBar {...props(ativa)} acima={acima} />
      </BottomTabBarHeightCallbackContext.Provider>,
    ),
  );
  return raiz.container;
}

const abas = (tela: TestInstance) => tela.queryAll((no) => no.props.role === 'tab');
const botaoNovo = (tela: TestInstance) =>
  tela.queryAll((no) => no.props.accessibilityLabel === 'Nova receita')[0];

beforeEach(() => {
  jest.clearAllMocks();
});

describe('TabBar', () => {
  it('mostra as quatro abas, sem rótulo visível, e o botão Nova receita', async () => {
    const tela = await desenhar();

    expect(abas(tela).map((a) => a.props.accessibilityLabel)).toEqual([
      'Estante',
      'Trocas',
      'Calculadora',
      'Perfil',
    ]);
    expect(botaoNovo(tela)).toBeDefined();
    // Nenhum texto desenhado: só ícones.
    expect(tela.queryAll((no) => no.type === 'Text')).toHaveLength(0);
  });

  it('deixa o espaço do botão no meio, entre Trocas e Calculadora', async () => {
    const tela = await desenhar();
    const lista = tela.queryAll((no) => no.props.role === 'tablist')[0];
    // O primeiro filho é o fundo da barra; o segundo agrupa as abas.
    const grupo = lista.children[1];
    const ordem = (typeof grupo === 'string' ? [] : grupo.children)
      .map((f) =>
        typeof f !== 'string' && f.props.role === 'tab' ? f.props.accessibilityLabel : 'espaço',
      );

    expect(ordem).toEqual(['Estante', 'Trocas', 'espaço', 'Calculadora', 'Perfil']);
  });

  it.each([0, 1, 2, 3])('só a aba %p está selecionada', async (ativa) => {
    const selecionadas = abas(await desenhar(ativa)).map((a) => a.props.accessibilityState?.selected);

    expect(selecionadas).toEqual([0, 1, 2, 3].map((i) => i === ativa));
  });

  it('só a aba ativa tem o pontinho', async () => {
    const tela = await desenhar(2);
    const comPonto = abas(tela).map(
      (a) => a.queryAll((no) => no.props['aria-hidden'] === true).length,
    );
    expect(comPonto).toEqual([0, 0, 1, 0]);
  });

  it('tocar numa aba navega; tocar na ativa não', async () => {
    const tela = await desenhar(0);
    const [estante, , calculadora] = abas(tela);

    await act(async () => calculadora.props.onClick({}));
    expect(navigateToTab).toHaveBeenCalledWith('calculadora');

    navigateToTab.mockClear();
    await act(async () => estante.props.onClick({}));
    expect(navigateToTab).not.toHaveBeenCalled();
  });

  it('respeita quem cancela o toque', async () => {
    emit.mockReturnValueOnce({ defaultPrevented: true });
    const tela = await desenhar(0);

    await act(async () => abas(tela)[1].props.onClick({}));
    expect(navigateToTab).not.toHaveBeenCalled();
  });

  it('o + leva para a nova receita', async () => {
    const tela = await desenhar();

    await act(async () => botaoNovo(tela).props.onClick({}));
    expect(mockPush).toHaveBeenCalledWith('/receita/nova');
  });

  it('some com o teclado aberto e volta ao fechar', async () => {
    const ouvintes: Record<string, () => void> = {};
    jest.spyOn(Keyboard, 'addListener').mockImplementation(((evento: string, fn: () => void) => {
      ouvintes[evento] = fn;
      return { remove: jest.fn() };
    }) as never);
    const tela = await desenhar();
    expect(abas(tela)).toHaveLength(4);

    await act(async () => ouvintes.keyboardDidShow());
    expect(abas(tela)).toHaveLength(0);

    await act(async () => ouvintes.keyboardDidHide());
    expect(abas(tela)).toHaveLength(4);
  });

  it('flutua sobre o fim da tela e deixa os cantos sem fundo, para o conteúdo aparecer', async () => {
    const tela = await desenhar();
    const [raiz] = tela.queryAll((no) => typeof no.props.onLayout === 'function');
    const [lista] = tela.queryAll((no) => no.props.role === 'tablist');
    const estilo = StyleSheet.flatten(raiz.props.style);
    const barra = StyleSheet.flatten(lista.props.style);

    expect(estilo).toMatchObject({ position: 'absolute', bottom: 0 });
    expect(barra.backgroundColor).toBeUndefined();
    expect(barra.borderTopLeftRadius).toBeGreaterThan(0);
  });

  it('diz às telas quanto da base ela cobre, e zero com o teclado aberto', async () => {
    const ouvintes: Record<string, () => void> = {};
    jest.spyOn(Keyboard, 'addListener').mockImplementation(((evento: string, fn: () => void) => {
      ouvintes[evento] = fn;
      return { remove: jest.fn() };
    }) as never);
    const informar = jest.fn();
    const tela = await desenhar(0, informar);
    const [raiz] = tela.queryAll((no) => typeof no.props.onLayout === 'function');

    await act(async () => raiz.props.onLayout({ nativeEvent: { layout: { height: 107 } } }));
    expect(informar).toHaveBeenLastCalledWith(107);

    await act(async () => ouvintes.keyboardDidShow());
    expect(informar).toHaveBeenLastCalledWith(0);
  });

  describe('com algo acima da barra', () => {
    const card = <Text testID="card">Preparo em andamento</Text>;

    it('desenha dentro do contêiner que informa a altura, antes das abas', async () => {
      const tela = await desenhar(0, undefined, card);
      const [raiz] = tela.queryAll((no) => typeof no.props.onLayout === 'function');
      const filhos = raiz.children.filter((filho): filho is TestInstance => typeof filho !== 'string');

      expect(filhos[0].props.testID).toBe('card');
      expect(filhos[1].queryAll((no) => no.props.role === 'tablist')).toHaveLength(1);
    });

    it('o botão + continua alinhado à barra, e não ao card', async () => {
      const tela = await desenhar(0, undefined, card);
      const [area] = tela.queryAll(
        (no) => no.queryAll((filho) => filho.props.role === 'tablist').length > 0 && no.props.onLayout === undefined,
      );
      const mais = botaoNovo(tela);

      expect(area.queryAll((no) => no.props.accessibilityLabel === 'Nova receita')).toHaveLength(1);
      expect(StyleSheet.flatten(mais.props.style)).toMatchObject({ position: 'absolute', top: 0 });
    });

    it('some com a barra quando o teclado abre', async () => {
      const ouvintes: Record<string, () => void> = {};
      jest.spyOn(Keyboard, 'addListener').mockImplementation(((evento: string, fn: () => void) => {
        ouvintes[evento] = fn;
        return { remove: jest.fn() };
      }) as never);
      const tela = await desenhar(0, undefined, card);
      expect(tela.queryAll((no) => no.props.testID === 'card')).toHaveLength(1);

      await act(async () => ouvintes.keyboardDidShow());
      expect(tela.queryAll((no) => no.props.testID === 'card')).toHaveLength(0);
    });

    it('sem nada acima, o contêiner só tem a área da barra', async () => {
      const tela = await desenhar();
      const [raiz] = tela.queryAll((no) => typeof no.props.onLayout === 'function');

      expect(raiz.children).toHaveLength(1);
    });
  });
});
