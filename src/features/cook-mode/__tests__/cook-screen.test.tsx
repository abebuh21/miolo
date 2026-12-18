import { act } from 'react';
import { BackHandler, StyleSheet } from 'react-native';
import { createRoot, type Root, type TestInstance } from 'test-renderer';

import { focarNoAcessivel } from '@/components/accessibility-focus';
import { limparMarcacoes } from '@/features/bench/use-checklist';
import { useBenchRecipe } from '@/features/bench/use-bench-recipe';
import type { Passo, Receita } from '@/features/recipes/types';

import {
  avancarPreparo,
  comecarPreparo,
  encerrarPreparo,
  iniciarTimerDoPasso,
  minimizarPreparo,
  obterPreparo,
} from '../active-prep';
import { AVISO_OUTRO_PREPARO, AVISO_RECEITA_MUDOU, type EntradaDoPreparo } from '../active-state';
import { CookScreen } from '../components/cook-screen';
import { cancelarTudo } from '../timer-notifications';

const mockDismissTo = jest.fn();
const mockReplace = jest.fn();
const mockAviso = jest.fn();

jest.mock('expo-router', () => ({
  DefaultTheme: { colors: {} },
  router: {
    dismissTo: (...args: unknown[]) => mockDismissTo(...args),
    replace: (...args: unknown[]) => mockReplace(...args),
    canGoBack: () => false,
    back: jest.fn(),
  },
}));
jest.mock('expo-status-bar', () => ({ StatusBar: () => null }));
jest.mock('react-native-svg', () => {
  const { View } = jest.requireActual('react-native');
  const Vazio = () => <View />;
  return { __esModule: true, default: Vazio, Defs: Vazio, LinearGradient: Vazio, Rect: Vazio, Stop: Vazio };
});
jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));
jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
}));
jest.mock('@/components/toast', () => ({ useToast: () => mockAviso }));
jest.mock('@/components/accessibility-focus', () => ({ focarNoAcessivel: jest.fn() }));
jest.mock('@/features/bench/use-bench-recipe', () => ({ useBenchRecipe: jest.fn() }));
jest.mock('@/features/bench/use-checklist', () => ({ limparMarcacoes: jest.fn() }));
jest.mock('../haptics', () => ({ toqueLeve: jest.fn(async () => undefined) }));
jest.mock('../use-keep-awake', () => ({ useKeepAwake: () => ({ ativo: true }) }));
jest.mock('../timer-feedback', () => ({ avisarFimDoTempo: jest.fn(), cancelarAviso: jest.fn() }));
jest.mock('../timer-notifications', () => ({
  agendarFim: jest.fn(async () => 'aviso-1'),
  cancelar: jest.fn(async () => undefined),
  cancelarTudo: jest.fn(async () => undefined),
  configurarNotificacoes: jest.fn(async () => undefined),
  pedirPermissao: jest.fn(async () => true),
}));
// A interface do passo (anel, controles) tem testes próprios: aqui só interessa o que ela lê do preparo.
jest.mock('../components/step-panel', () => {
  const { Text } = jest.requireActual('react-native');
  const { useStepTimer } = jest.requireActual('../use-step-timer');
  return {
    StepPanel: ({ passo }: { passo: { titulo: string } }) => {
      const timer = useStepTimer();
      return (
        <Text testID="passo">
          {passo.titulo} | {timer.semTimer ? 'sem timer' : `${timer.status} ${timer.relogio}`}
        </Text>
      );
    },
  };
});
jest.mock('../components/exit-modal', () => {
  const { Pressable, View } = jest.requireActual('react-native');
  return {
    ExitModal: ({
      visivel,
      onContinuar,
      onSair,
    }: {
      visivel: boolean;
      onContinuar: () => void;
      onSair: () => void;
    }) =>
      visivel ? (
        <View accessibilityLabel="Sair do preparo?">
          <Pressable accessibilityLabel="Continuar preparando" onPress={onContinuar} />
          <Pressable accessibilityLabel="Descartar o preparo" onPress={onSair} />
        </View>
      ) : null,
  };
});

const passos: Passo[] = [
  { id: 1, posicao: 1, titulo: 'Misture', instrucao: 'Misture tudo.', duracaoSeg: null },
  { id: 2, posicao: 2, titulo: 'Sove', instrucao: 'Sove a massa.', duracaoSeg: 600 },
  { id: 3, posicao: 3, titulo: 'Asse', instrucao: 'Asse até dourar.', duracaoSeg: 1800 },
];

const receita = {
  id: 7,
  titulo: 'Pão de leite macio',
  ingredientes: [
    { id: 1, posicao: 1, nome: 'Fermento biológico seco', quantidade: 5, unidade: 'g', escala: true, substituto: null },
    { id: 2, posicao: 2, nome: 'Ovo', quantidade: 2, unidade: 'un', escala: true, substituto: null },
    { id: 3, posicao: 3, nome: 'Leite', quantidade: 250, unidade: 'ml', escala: true, substituto: null },
  ],
  passos,
  rendimentoQtd: 8,
  rendimentoUnidade: 'pães',
  atualizadaEm: 'v1',
} as unknown as Receita;

const entrada: EntradaDoPreparo = {
  receitaId: 7,
  titulo: 'Pão de leite macio',
  quantidade: '8',
  versaoDaReceita: 'v1',
  passos: passos.map(({ id, titulo, duracaoSeg }) => ({ id, titulo, duracaoSeg })),
};

let raiz: Root;
let voltarDoAndroid: () => boolean = () => false;
let inscricoes: jest.Mock[] = [];

async function desenhar(quantidade?: string) {
  jest.mocked(useBenchRecipe).mockReturnValue({
    leitura: { estado: 'pronta', receita },
    tentarDeNovo: jest.fn(),
  } as unknown as ReturnType<typeof useBenchRecipe>);
  raiz = createRoot();
  await act(async () => raiz.render(<CookScreen id={7} quantidade={quantidade} />));
  return raiz.container;
}

const botao = (tela: TestInstance, rotulo: string) =>
  tela.queryAll((no) => no.props.accessibilityLabel === rotulo)[0];
const apertar = (no: TestInstance) => act(async () => no.props.onClick({}));
const textoDoPasso = (tela: TestInstance) =>
  tela.queryAll((no) => no.props.testID === 'passo')[0]?.children.join('');
const textos = (tela: TestInstance) =>
  tela.queryAll((no) => no.type === 'Text').map((no) => no.children.join(''));

beforeEach(() => {
  jest.useFakeTimers({ now: 1_700_000_000_000 });
  encerrarPreparo();
  jest.clearAllMocks();
  inscricoes = [];
  jest.spyOn(BackHandler, 'addEventListener').mockImplementation(((
    _evento: string,
    ouvinte: () => boolean,
  ) => {
    voltarDoAndroid = ouvinte;
    const remove = jest.fn();
    inscricoes.push(remove);
    return { remove };
  }) as never);
});

afterEach(async () => {
  await act(async () => raiz?.unmount());
  encerrarPreparo();
  jest.useRealTimers();
});

describe('CookScreen: abrir', () => {
  it('sem preparo ativo, começa no primeiro passo, com a escala da rota', async () => {
    const tela = await desenhar('16');

    expect(obterPreparo()).toMatchObject({ receitaId: 7, indice: 0, quantidade: '16' });
    expect(textos(tela)).toEqual(
      expect.arrayContaining(['Pão de leite macio', 'Receita ×2 · 16 pães', 'Passo 1 de 3']),
    );
    expect(textoDoPasso(tela)).toBe('Misture | sem timer');
  });

  it('tem o "<" para minimizar à esquerda e o "X" para encerrar à direita', async () => {
    const tela = await desenhar();
    const cabecalho = tela
      .queryAll(
        (no) =>
          no.props.accessibilityLabel === 'Minimizar preparo' ||
          no.props.accessibilityLabel === 'Encerrar preparo',
      )
      .map((no) => no.props.accessibilityLabel);

    expect(cabecalho).toEqual(['Minimizar preparo', 'Encerrar preparo']);
  });

  it('retoma o preparo em andamento: mesmo passo, relógio certo, sem recomeçar', async () => {
    comecarPreparo(entrada);
    avancarPreparo();
    iniciarTimerDoPasso();
    minimizarPreparo();
    await act(async () => jest.advanceTimersByTimeAsync(3000));

    const tela = await desenhar();

    expect(obterPreparo()).toMatchObject({ indice: 1, minimizado: false });
    expect(textos(tela)).toContain('Passo 2 de 3');
    expect(textoDoPasso(tela)).toBe('Sove | rodando 09:57');
  });

  it('mostra o relógio andando enquanto a tela está aberta', async () => {
    comecarPreparo(entrada);
    avancarPreparo();
    const tela = await desenhar();

    await act(async () => iniciarTimerDoPasso());
    await act(async () => jest.advanceTimersByTimeAsync(5000));

    expect(textoDoPasso(tela)).toBe('Sove | rodando 09:55');
  });

  it('receita da mesma escala mas outra: não começa e avisa', async () => {
    comecarPreparo({ ...entrada, receitaId: 8, titulo: 'Bolo' });

    await desenhar('8');

    expect(obterPreparo()?.receitaId).toBe(8);
    expect(mockAviso).toHaveBeenCalledWith(AVISO_OUTRO_PREPARO);
    expect(mockDismissTo).toHaveBeenCalledWith({
      pathname: '/receita/[id]',
      params: { id: '7', quantidade: '8' },
    });
  });

  it('receita editada desde o início do preparo: encerra o velho, avisa e começa de novo', async () => {
    comecarPreparo({ ...entrada, versaoDaReceita: 'v0' });
    avancarPreparo();

    await desenhar();

    expect(mockAviso).toHaveBeenCalledWith(AVISO_RECEITA_MUDOU);
    expect(obterPreparo()).toMatchObject({ indice: 0, versaoDaReceita: 'v1' });
  });
});

describe('CookScreen: minimizar', () => {
  it('"<" minimiza, não cancela nada e leva à Estante', async () => {
    const tela = await desenhar();

    await apertar(botao(tela, 'Minimizar preparo'));

    expect(obterPreparo()?.minimizado).toBe(true);
    expect(mockDismissTo).toHaveBeenCalledWith('/');
    expect(cancelarTudo).not.toHaveBeenCalled();
  });

  it('o botão voltar do Android minimiza, em vez de pedir confirmação', async () => {
    const tela = await desenhar();

    let tratado = false;
    await act(async () => {
      tratado = voltarDoAndroid();
    });

    expect(tratado).toBe(true);
    expect(obterPreparo()?.minimizado).toBe(true);
    expect(mockDismissTo).toHaveBeenCalledWith('/');
    expect(botao(tela, 'Continuar preparando')).toBeUndefined();
  });

  it('fechar a tela não encerra: o timer segue rodando', async () => {
    comecarPreparo(entrada);
    avancarPreparo();
    const tela = await desenhar();
    await act(async () => iniciarTimerDoPasso());
    jest.mocked(cancelarTudo).mockClear();
    await apertar(botao(tela, 'Minimizar preparo'));

    await act(async () => raiz.unmount());
    await act(async () => jest.advanceTimersByTimeAsync(4000));

    expect(cancelarTudo).not.toHaveBeenCalled();
    expect(obterPreparo()?.timer).toMatchObject({ status: 'rodando', restanteMs: 596_000 });
  });
});

describe('CookScreen: encerrar', () => {
  it('"X" abre a confirmação e só encerra ao confirmar', async () => {
    const tela = await desenhar();

    await apertar(botao(tela, 'Encerrar preparo'));
    expect(botao(tela, 'Sair do preparo?')).toBeDefined();
    expect(obterPreparo()).not.toBeNull();
    expect(mockDismissTo).not.toHaveBeenCalled();

    await apertar(botao(tela, 'Continuar preparando'));
    expect(botao(tela, 'Sair do preparo?')).toBeUndefined();
    expect(obterPreparo()).not.toBeNull();

    await apertar(botao(tela, 'Encerrar preparo'));
    await apertar(botao(tela, 'Descartar o preparo'));
    expect(obterPreparo()).toBeNull();
    expect(limparMarcacoes).toHaveBeenCalledWith(7);
    expect(cancelarTudo).toHaveBeenCalled();
    expect(mockDismissTo).toHaveBeenCalledWith({
      pathname: '/receita/[id]',
      params: { id: '7', quantidade: '8' },
    });
  });
});

describe('CookScreen: passos', () => {
  it('avança, volta e começa cada passo com o timer parado', async () => {
    const tela = await desenhar();

    await apertar(botao(tela, 'Passo anterior'));
    expect(obterPreparo()?.indice).toBe(0);

    await apertar(tela.queryAll((no) => no.props.role === 'button' && !no.props.accessibilityLabel)[0]);
    expect(textos(tela)).toContain('Passo 2 de 3');
    expect(textoDoPasso(tela)).toBe('Sove | parado 10:00');

    await apertar(botao(tela, 'Passo anterior'));
    expect(textos(tela)).toContain('Passo 1 de 3');
  });

  it('concluir o último passo limpa o preparo e abre a tela "pronta"', async () => {
    comecarPreparo(entrada);
    avancarPreparo();
    avancarPreparo();
    const tela = await desenhar();
    await act(async () => jest.advanceTimersByTimeAsync(95_000));

    await apertar(tela.queryAll((no) => no.props.role === 'button' && !no.props.accessibilityLabel)[0]);

    expect(obterPreparo()).toBeNull();
    expect(limparMarcacoes).toHaveBeenCalledWith(7);
    expect(mockReplace).toHaveBeenCalledWith({
      pathname: '/receita/[id]/pronta',
      params: { id: '7', quantidade: '8', duracaoSeg: '95' },
    });
  });
});

describe('CookScreen: conversor', () => {
  const rotulos = (tela: TestInstance) =>
    tela.queryAll((no) => no.props.role === 'button').map((no) => no.props.accessibilityLabel);
  const abrir = (tela: TestInstance) => apertar(botao(tela, 'Abrir o conversor de medidas'));
  const gaveta = (tela: TestInstance) => tela.queryAll((no) => no.props.role === 'dialog')[0];
  const campo = (tela: TestInstance) =>
    tela.queryAll((no) => no.props.accessibilityLabel === 'Valor a converter')[0];

  it('o botão da calculadora fica entre "Passo anterior" e "Concluí este passo"', async () => {
    const tela = await desenhar();

    expect(rotulos(tela)).toEqual([
      'Minimizar preparo',
      'Encerrar preparo',
      'Passo anterior',
      'Abrir o conversor de medidas',
      undefined,
    ]);
  });

  it('"Concluí este passo" fica numa linha só: encolhe a fonte em vez de quebrar o texto', async () => {
    const tela = await desenhar();
    const texto = tela.queryAll((no) => no.type === 'Text' && no.children.join('') === 'Concluí este passo')[0];

    expect(texto.props.numberOfLines).toBe(1);
    expect(texto.props.adjustsFontSizeToFit).toBe(true);
    expect(texto.props.minimumFontScale).toBeLessThan(1);
    expect(texto.props.maxFontSizeMultiplier).toBeLessThanOrEqual(1.2);
    expect(StyleSheet.flatten(texto.props.style).fontSize).toBeLessThanOrEqual(17);
  });

  it('o botão tem alvo de pelo menos 44 px, como o do passo anterior', async () => {
    const tela = await desenhar();
    const estilo = (no: TestInstance) => StyleSheet.flatten(no.props.style);

    expect(estilo(botao(tela, 'Abrir o conversor de medidas'))).toMatchObject({ width: 60, height: 60 });
    expect(estilo(botao(tela, 'Passo anterior'))).toMatchObject({ width: 60, height: 60 });
  });

  it('abre a gaveta com os ingredientes da receita; os sem densidade, os em "un" e o resto ficam fora', async () => {
    const tela = await desenhar();
    expect(gaveta(tela)).toBeUndefined();

    await abrir(tela);

    expect(gaveta(tela).props['aria-label']).toBe('Conversor de medidas');
    const chips = tela
      .queryAll((no) => no.props.role === 'radiogroup' && no.props.accessibilityLabel === 'Ingrediente da receita')[0]
      .queryAll((no) => no.props.role === 'radio')
      .map((no) => no.props.accessibilityLabel);
    expect(chips).toEqual(['Fermento biológico seco', 'Leite']);
  });

  it('na escala ×2, o campo vem com a quantidade da receita dobrada', async () => {
    const tela = await desenhar('16');

    await abrir(tela);

    expect(campo(tela).props.value).toBe('10');
  });

  it('retomando com outra escala na rota, a gaveta segue a escala do preparo, não a da Bancada', async () => {
    comecarPreparo({ ...entrada, quantidade: '16' });
    minimizarPreparo();
    const tela = await desenhar('4');

    await abrir(tela);

    expect(obterPreparo()?.quantidade).toBe('16');
    expect(campo(tela).props.value).toBe('10'); // 5 g × 2, e não 5 g × 0,5
  });

  it('abrir, usar e fechar a gaveta não mexe no passo nem no timer', async () => {
    comecarPreparo(entrada);
    avancarPreparo();
    iniciarTimerDoPasso();
    const tela = await desenhar();
    await act(async () => jest.advanceTimersByTimeAsync(18_000));
    expect(textoDoPasso(tela)).toBe('Sove | rodando 09:42');
    jest.mocked(cancelarTudo).mockClear(); // o setup já trocou de passo

    await abrir(tela);
    await act(async () => campo(tela).props.onChangeText('3'));
    await act(async () => jest.advanceTimersByTimeAsync(2_000));
    expect(textoDoPasso(tela)).toBe('Sove | rodando 09:40');
    expect(textos(tela)).toContain('09:40 rodando');

    await apertar(botao(tela, 'Fechar o conversor'));
    await act(async () => jest.advanceTimersByTimeAsync(400)); // a gaveta desce antes de sair
    expect(gaveta(tela)).toBeUndefined();
    expect(obterPreparo()).toMatchObject({ indice: 1, minimizado: false });
    expect(obterPreparo()?.timer?.status).toBe('rodando');
    expect(cancelarTudo).not.toHaveBeenCalled();
  });

  it('com a gaveta aberta, o voltar do Android não minimiza o preparo: só o diálogo reage', async () => {
    const tela = await desenhar();
    const inscricoesAntes = inscricoes.length;

    await abrir(tela);

    // O guarda do voltar sai de cena enquanto a gaveta está aberta; o Modal cuida do botão.
    expect(inscricoes[inscricoesAntes - 1]).toHaveBeenCalled();
    expect(inscricoes.length).toBe(inscricoesAntes);
    const modal = tela.queryAll((no) => typeof no.props.onRequestClose === 'function')[0];
    act(() => modal.props.onRequestClose());
    expect(gaveta(tela)).toBeUndefined();
    expect(obterPreparo()?.minimizado).toBe(false);
  });

  it.each([
    ['a barrinha do topo', (tela: TestInstance) => apertar(botao(tela, 'Fechar o conversor'))],
    [
      'o toque no fundo',
      (tela: TestInstance) =>
        apertar(
          tela.queryAll((no) => no.props['aria-hidden'] === true && typeof no.props.onClick === 'function')[0],
        ),
    ],
    [
      'o voltar do Android',
      async (tela: TestInstance) => {
        const modal = tela.queryAll((no) => typeof no.props.onRequestClose === 'function')[0];
        act(() => modal.props.onRequestClose());
      },
    ],
  ])('fecha por %s e devolve o foco ao botão da calculadora', async (_nome, fechar) => {
    const tela = await desenhar();
    await abrir(tela);
    await act(async () => jest.advanceTimersByTimeAsync(400));
    jest.mocked(focarNoAcessivel).mockClear();

    await fechar(tela);
    await act(async () => jest.advanceTimersByTimeAsync(400)); // a gaveta desce antes de sair

    expect(gaveta(tela)).toBeUndefined();
    expect(focarNoAcessivel).toHaveBeenCalledTimes(1);
  });

  it('o estado da gaveta não persiste: reabrir recomeça do primeiro ingrediente', async () => {
    const tela = await desenhar('16');
    await abrir(tela);
    await act(async () => campo(tela).props.onChangeText('777'));
    await apertar(botao(tela, 'Fechar o conversor'));
    await act(async () => jest.advanceTimersByTimeAsync(400)); // a gaveta desce antes de sair

    await abrir(tela);

    expect(campo(tela).props.value).toBe('10');
  });
});
