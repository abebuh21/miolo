import { act } from 'react';
import { StyleSheet } from 'react-native';
import { createRoot, type TestInstance } from 'test-renderer';

import { IngredientCard } from '../ingredient-card';
import { IngredientSheet } from '../ingredient-sheet';

jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));
jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
}));

const LISTA = [
  { nome: 'amido de milho', apelidos: ['maisena'], categoria: 'Farinhas' as const },
  { nome: 'farinha de trigo', apelidos: ['farinha'], categoria: 'Farinhas' as const },
  { nome: 'óleo vegetal', apelidos: ['óleo'], categoria: 'Gorduras' as const },
];

const aoEscolher = jest.fn();
const aoFechar = jest.fn();

async function desenhar(visivel = true, selecionado = 'Óleo vegetal') {
  const raiz = createRoot();
  await act(async () =>
    raiz.render(
      <IngredientSheet
        visivel={visivel}
        ingredientes={LISTA}
        selecionado={selecionado}
        onEscolher={aoEscolher}
        onFechar={aoFechar}
      />,
    ),
  );
  return raiz;
}

const textos = (no: TestInstance) =>
  no.queryAll((n) => n.type === 'Text').map((n) => n.children.join(''));
const ROTULOS_DOS_FILTROS = [
  'Todos',
  'Laticínios',
  'Gorduras',
  'Farinhas',
  'Fermentos',
  'Açúcares',
  'Chocolates',
  'Grãos e massas',
  'Frutas',
];
const linhas = (tela: TestInstance) =>
  tela.queryAll(
    (no) =>
      no.props.accessibilityState?.selected !== undefined &&
      !ROTULOS_DOS_FILTROS.includes(no.props.accessibilityLabel),
  );
const filtro = (tela: TestInstance, rotulo: string) =>
  tela.queryAll((no) => no.props.accessibilityLabel === rotulo && no.props.role === 'button')[0];
const campo = (tela: TestInstance) =>
  tela.queryAll((no) => no.props.accessibilityLabel === 'Buscar ingrediente')[0];
const botao = (tela: TestInstance, rotulo: string) =>
  tela.queryAll((no) => no.props.accessibilityLabel === rotulo && no.props.onClick)[0];

beforeEach(() => {
  jest.clearAllMocks();
  jest.useFakeTimers();
});

afterEach(() => jest.useRealTimers());

describe('IngredientSheet', () => {
  it('fechada, não mostra nada', async () => {
    const { container } = await desenhar(false);

    expect(container.queryAll((no) => no.props.role === 'dialog')).toHaveLength(0);
  });

  it('aberta, é um diálogo com título, busca e a lista inteira', async () => {
    const { container } = await desenhar();
    const [dialogo] = container.queryAll((no) => no.props.role === 'dialog');

    expect(dialogo.props['aria-label']).toBe('Escolher ingrediente');
    expect(textos(container)).toEqual(
      expect.arrayContaining(['Escolher ingrediente', 'Amido de milho', 'Farinha de trigo', 'Óleo vegetal']),
    );
    expect(linhas(container)).toHaveLength(3);
  });

  it('abre sem pôr o foco na busca, para o teclado só subir se a pessoa tocar no campo', async () => {
    const { container } = await desenhar();

    expect(campo(container).props.autoFocus).toBeFalsy();
  });

  it('marca como selecionado o ingrediente em uso, mesmo escrito de outro jeito', async () => {
    const { container } = await desenhar(true, 'óleo');

    expect(linhas(container).map((l) => [l.props.accessibilityLabel, l.props.accessibilityState.selected])).toEqual([
      ['Amido de milho', false],
      ['Farinha de trigo', false],
      ['Óleo vegetal', true],
    ]);
  });

  it('a busca encontra pelo apelido e sem acento', async () => {
    const { container } = await desenhar();

    await act(async () => campo(container).props.onChangeText('MAISENA'));
    expect(linhas(container).map((l) => l.props.accessibilityLabel)).toEqual(['Amido de milho']);

    await act(async () => campo(container).props.onChangeText('oleo'));
    expect(linhas(container).map((l) => l.props.accessibilityLabel)).toEqual(['Óleo vegetal']);
  });

  it('sem resultado, avisa', async () => {
    const { container } = await desenhar();

    await act(async () => campo(container).props.onChangeText('xyz'));
    expect(linhas(container)).toHaveLength(0);
    expect(textos(container)).toContain('Nenhum ingrediente encontrado.');
  });

  it('tocar num ingrediente avisa qual foi', async () => {
    const { container } = await desenhar();

    await act(async () => botao(container, 'Amido de milho').props.onClick({}));
    expect(aoEscolher).toHaveBeenCalledWith('amido de milho');
  });

  it('fecha pela alça, pelo toque fora e pelo voltar do Android', async () => {
    const raiz = await desenhar();

    await act(async () => botao(raiz.container, 'Fechar').props.onClick({}));
    await act(async () => jest.advanceTimersByTimeAsync(400));
    expect(aoFechar).toHaveBeenCalledTimes(1);

    const [fundo] = raiz.container.queryAll((no) => no.props['aria-hidden'] === true && no.props.onClick);
    await act(async () => fundo.props.onClick({}));
    expect(aoFechar).toHaveBeenCalledTimes(2);

    const [modal] = raiz.container.queryAll((no) => no.props.onRequestClose);
    await act(async () => modal.props.onRequestClose());
    expect(aoFechar).toHaveBeenCalledTimes(3);
  });

  it('tem a barrinha no topo, sem botão Fechar separado, e ela aceita o arrasto para baixo', async () => {
    const { container } = await desenhar();
    const alca = botao(container, 'Fechar');

    expect(alca.props.role).toBe('button');
    expect(container.queryAll((no) => no.props.accessibilityLabel === 'Fechar' && no.props.onClick)).toHaveLength(1);
    expect(textos(container)).not.toContain('Fechar');
    expect(container.queryAll((no) => typeof no.props.onResponderRelease === 'function')).not.toHaveLength(0);
  });

  it('a barrinha tem 48 × 5 px e fica centralizada, num contêiner de largura total', async () => {
    const { container } = await desenhar();
    const toque = botao(container, 'Fechar');
    const barra = toque.children[0] as TestInstance;
    const zona = container.queryAll((no) => no.props.onResponderRelease && no.props.style?.width === '100%')[0];

    expect(StyleSheet.flatten(barra.props.style)).toMatchObject({ width: 48, height: 5 });
    expect(StyleSheet.flatten(toque.props.style).alignItems).toBe('center');
    expect(StyleSheet.flatten(zona.props.style).width).toBe('100%');
  });

  it('o filtro de categorias começa em "Todas" e restringe a lista', async () => {
    const { container } = await desenhar();

    expect(filtro(container, 'Todos').props.accessibilityState.selected).toBe(true);

    await act(async () => filtro(container, 'Gorduras').props.onClick({}));
    expect(linhas(container).map((l) => l.props.accessibilityLabel)).toEqual(['Óleo vegetal']);
    expect(filtro(container, 'Gorduras').props.accessibilityState.selected).toBe(true);

    await act(async () => filtro(container, 'Gorduras').props.onClick({}));
    expect(linhas(container)).toHaveLength(3);
  });

  it('a categoria e a busca se somam', async () => {
    const { container } = await desenhar();

    await act(async () => filtro(container, 'Farinhas').props.onClick({}));
    await act(async () => campo(container).props.onChangeText('maisena'));
    expect(linhas(container).map((l) => l.props.accessibilityLabel)).toEqual(['Amido de milho']);

    await act(async () => campo(container).props.onChangeText('óleo'));
    expect(linhas(container)).toHaveLength(0);
  });

  it('a folha tem altura fixa, não importa quantos ingredientes sobrem no filtro', async () => {
    const { container } = await desenhar();
    const altura = () => StyleSheet.flatten(container.queryAll((no) => no.props.role === 'dialog')[0].props.style);

    const antes = altura();
    await act(async () => campo(container).props.onChangeText('maisena'));
    const depois = altura();

    expect(antes.height).toBe('83%');
    expect(depois.height).toBe('83%');
    expect(antes.maxHeight).toBeUndefined();
  });

  it('as linhas têm 60 px, divisória de 1 px e a última fica sem ela', async () => {
    const { container } = await desenhar();
    const estilos = linhas(container).map((l) => StyleSheet.flatten(l.props.style));

    expect(estilos.every((e) => e.minHeight === 60)).toBe(true);
    expect(estilos[0].borderBottomWidth).toBe(1);
    expect(estilos[2].borderBottomWidth).toBe(0);
  });

  it('a busca de uma abertura não vale para a seguinte', async () => {
    const raiz = await desenhar();
    await act(async () => campo(raiz.container).props.onChangeText('maisena'));

    await act(async () =>
      raiz.render(
        <IngredientSheet visivel={false} ingredientes={LISTA} selecionado="" onEscolher={aoEscolher} onFechar={aoFechar} />,
      ),
    );
    await act(async () =>
      raiz.render(
        <IngredientSheet visivel ingredientes={LISTA} selecionado="" onEscolher={aoEscolher} onFechar={aoFechar} />,
      ),
    );

    expect(campo(raiz.container).props.value).toBe('');
    expect(linhas(raiz.container)).toHaveLength(3);
  });
});

describe('IngredientCard', () => {
  it('mostra o nome e a dica, e abre a escolha ao tocar', async () => {
    const aoTocar = jest.fn();
    const raiz = createRoot();
    await act(async () => raiz.render(<IngredientCard nome="óleo vegetal" onPress={aoTocar} />));
    const [cartao] = raiz.container.queryAll((no) => no.props.accessibilityRole === 'button');

    expect(textos(raiz.container)).toEqual(['Óleo vegetal', 'toque para trocar o ingrediente']);
    expect(cartao.props.accessibilityLabel).toBe('Ingrediente: Óleo vegetal');
    expect(cartao.props.accessibilityHint).toBe('Toque para trocar o ingrediente');

    await act(async () => cartao.props.onClick({}));
    expect(aoTocar).toHaveBeenCalledTimes(1);
  });
});
