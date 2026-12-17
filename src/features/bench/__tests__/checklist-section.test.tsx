import { act, useState } from 'react';
import { createRoot, type TestInstance } from 'test-renderer';

import type { Ingrediente } from '@/features/recipes/types';

import { ChecklistSection } from '../checklist-section';
import { MODO_INICIAL, type ModoDeMedida } from '../measure-mode';

jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));
jest.mock('expo-haptics', () => ({
  impactAsync: jest.fn(),
  selectionAsync: jest.fn(),
  ImpactFeedbackStyle: { Light: 'light' },
}));
jest.mock('react-native-svg', () => {
  const { View } = jest.requireActual('react-native');
  const Vazio = () => <View />;
  return { __esModule: true, default: Vazio, Line: Vazio, Path: Vazio };
});
jest.mock('react-native-reanimated', () => {
  const { View } = jest.requireActual('react-native');
  return {
    __esModule: true,
    default: { View },
    useSharedValue: (valor: number) => ({ get: () => valor, set: () => undefined }),
    useAnimatedStyle: () => ({}),
    withTiming: (valor: number) => valor,
  };
});

const NOTA = 'Valores aproximados · 1 xícara = 240 ml';

function ingrediente(
  id: number,
  nome: string,
  quantidade: number | null,
  unidade: Ingrediente['unidade'],
  escala = true,
): Ingrediente {
  return { id, posicao: id, nome, quantidade, unidade, escala, substituto: null };
}

const INGREDIENTES = [
  ingrediente(1, 'Farinha de trigo', 600, 'g'),
  ingrediente(2, 'Ovos', 2, 'un'),
  ingrediente(3, 'Sal', 3, 'g'),
  ingrediente(4, 'Goiabada', 200, 'g'),
  ingrediente(5, 'Manteiga', 4, 'colher de sopa'),
  ingrediente(6, 'Fermento biológico seco', 10, 'g'),
  ingrediente(7, 'Salsinha', null, 'g'),
];

const aoCalcular = jest.fn();

function Tela({ fator = 1, modoInicial = MODO_INICIAL }: { fator?: number; modoInicial?: ModoDeMedida }) {
  const [modo, setModo] = useState<ModoDeMedida>(modoInicial);
  return (
    <ChecklistSection
      receitaId={900}
      ingredientes={INGREDIENTES}
      fator={fator}
      modo={modo}
      onMudarModo={setModo}
      onCalcular={aoCalcular}
    />
  );
}

async function desenhar(props: Parameters<typeof Tela>[0] = {}) {
  const raiz = createRoot();
  await act(async () => raiz.render(<Tela {...props} />));
  return raiz.container;
}

const textos = (tela: TestInstance) =>
  tela.queryAll((no) => no.type === 'Text').map((no) => no.children.join(''));
const caixa = (tela: TestInstance, nome: string) =>
  tela.queryAll((no) => no.props.role === undefined && no.props.accessibilityRole === 'checkbox')
    .filter((no) => no.props.accessibilityLabel.startsWith(nome))[0];
const botaoDaQuantidade = (tela: TestInstance, nome: string) =>
  tela.queryAll((no) => no.props.accessibilityLabel?.startsWith(`Calcular por ${nome}`))[0];
const opcao = (tela: TestInstance, rotulo: string) =>
  tela.queryAll((no) => no.props.role === 'radio').filter((no) => textos(no)[0] === rotulo)[0];

beforeEach(() => jest.clearAllMocks());

describe('ChecklistSection · modo original', () => {
  it('escreve as quantidades como a receita guarda e não mostra a nota', async () => {
    const tela = await desenhar();
    const escritos = textos(tela);

    expect(escritos).toEqual(
      expect.arrayContaining(['600 g', '2 un', '3 g', '200 g', '4 colheres de sopa', '10 g', 'a gosto']),
    );
    expect(escritos).not.toContain(NOTA);
  });

  it('o seletor mostra Original marcado, depois da dica e antes dos ingredientes', async () => {
    const tela = await desenhar();

    expect(opcao(tela, 'Original').props.accessibilityState.checked).toBe(true);
    expect(opcao(tela, 'Medidas caseiras').props.accessibilityState.checked).toBe(false);
    const escritos = textos(tela);
    const dica = escritos.indexOf('Toque na quantidade para calcular pelo que você tem.');
    expect(dica).toBeGreaterThan(-1);
    expect(escritos.indexOf('Original')).toBeGreaterThan(dica);
    expect(escritos.indexOf('Original')).toBeLessThan(escritos.indexOf('Farinha de trigo'));
  });
});

describe('ChecklistSection · medidas caseiras', () => {
  it('tocar no seletor troca as quantidades e mostra a nota', async () => {
    const tela = await desenhar();

    await act(async () => opcao(tela, 'Medidas caseiras').props.onClick({}));
    const escritos = textos(tela);

    expect(opcao(tela, 'Medidas caseiras').props.accessibilityState.checked).toBe(true);
    expect(escritos).toEqual(
      expect.arrayContaining(['5 xícaras', '½ col. chá', '1 col. sopa']),
    );
    expect(escritos).toContain(NOTA);
  });

  it('mantém o que não converte: ovos em un, ingrediente sem densidade em g, colheres e "a gosto"', async () => {
    const tela = await desenhar({ modoInicial: 'caseiras' });
    const escritos = textos(tela);

    expect(escritos).toEqual(expect.arrayContaining(['2 un', '200 g', '4 colheres de sopa', 'a gosto']));
    expect(escritos).not.toContain('600 g');
    expect(escritos).not.toContain('10 g');
  });

  it('não escreve "≈" nas quantidades', async () => {
    const tela = await desenhar({ modoInicial: 'caseiras' });

    expect(textos(tela).filter((t) => t.includes('≈'))).toEqual([]);
  });

  it('voltar para Original volta às quantidades da receita e tira a nota', async () => {
    const tela = await desenhar({ modoInicial: 'caseiras' });

    await act(async () => opcao(tela, 'Original').props.onClick({}));

    expect(textos(tela)).toEqual(expect.arrayContaining(['600 g', '10 g']));
    expect(textos(tela)).not.toContain(NOTA);
  });

  it('a escala muda a medida: ×2 dobra a farinha e leva o sal à colher de chá inteira', async () => {
    const tela = await desenhar({ fator: 2, modoInicial: 'caseiras' });

    expect(textos(tela)).toEqual(expect.arrayContaining(['10 xícaras', '1 col. chá']));
  });

  it('o rótulo do ingrediente usa a medida por extenso', async () => {
    const tela = await desenhar({ modoInicial: 'caseiras' });

    expect(caixa(tela, 'Farinha de trigo').props.accessibilityLabel).toBe('Farinha de trigo, cinco xícaras');
    expect(caixa(tela, 'Ovos').props.accessibilityLabel).toBe('Ovos, 2 un');
    expect(caixa(tela, 'Sal').props.accessibilityLabel).toBe('Sal, cerca de meia colher de chá');
  });
});

describe('cálculo reverso nos dois modos', () => {
  it.each([
    ['original', 'Calcular por Farinha de trigo: 600 g'],
    ['caseiras', 'Calcular por Farinha de trigo: cinco xícaras'],
  ] as const)('no modo %s, o botão da quantidade abre o cálculo do ingrediente', async (modo, rotulo) => {
    const tela = await desenhar({ modoInicial: modo });
    const botao = botaoDaQuantidade(tela, 'Farinha de trigo');

    expect(botao.props.accessibilityLabel).toBe(rotulo);
    expect(botao.props.accessibilityHint).toBe('Abre o cálculo pelo que você tem');
    await act(async () => botao.props.onClick({}));
    expect(aoCalcular).toHaveBeenCalledWith(1);
  });

  it('o botão da quantidade não existe nos ingredientes que não escalam ou são "a gosto"', async () => {
    const tela = await desenhar({ modoInicial: 'caseiras' });

    expect(botaoDaQuantidade(tela, 'Salsinha')).toBeUndefined();
  });
});
