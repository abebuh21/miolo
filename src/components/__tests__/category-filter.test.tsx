import { act } from 'react';
import { createRoot, type TestInstance } from 'test-renderer';

import { CategoryFilter } from '../category-filter';

jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));
jest.mock('react-native-svg', () => {
  const { View } = jest.requireActual('react-native');
  const Vazio = () => <View />;
  return { __esModule: true, default: Vazio, Defs: Vazio, LinearGradient: Vazio, Rect: Vazio, Stop: Vazio };
});

const OPCOES = [
  { valor: 'paes', rotulo: 'Pães' },
  { valor: 'bolos', rotulo: 'Bolos' },
] as const;

async function desenhar(selecionada?: 'paes' | 'bolos') {
  const aoSelecionar = jest.fn();
  const raiz = createRoot();
  await act(async () =>
    raiz.render(
      <CategoryFilter opcoes={OPCOES} selecionada={selecionada} onSelecionar={aoSelecionar} />,
    ),
  );
  return { container: raiz.container, aoSelecionar };
}

const chips = (tela: TestInstance) => tela.queryAll((no) => no.props.role === 'button');
const chip = (tela: TestInstance, rotulo: string) =>
  chips(tela).find((no) => no.props.accessibilityLabel === rotulo) as TestInstance;

describe('CategoryFilter', () => {
  it('o rótulo do chip que desmarca pode ser trocado, para "Todos"', async () => {
    const raiz = createRoot();
    await act(async () =>
      raiz.render(<CategoryFilter opcoes={OPCOES} rotuloDeTodas="Todos" onSelecionar={jest.fn()} />),
    );

    expect(chips(raiz.container).map((c) => c.props.accessibilityLabel)).toEqual(['Todos', 'Pães', 'Bolos']);
  });

  it('põe "Todas" na frente, antes das categorias', async () => {
    const { container } = await desenhar();

    expect(chips(container).map((c) => c.props.accessibilityLabel)).toEqual(['Todas', 'Pães', 'Bolos']);
  });

  it('sem categoria marcada, "Todas" é a selecionada', async () => {
    const { container } = await desenhar();

    expect(chips(container).map((c) => c.props.accessibilityState.selected)).toEqual([true, false, false]);
  });

  it('só o marcado fica selecionado para o leitor de tela', async () => {
    const { container } = await desenhar('bolos');

    expect(chips(container).map((c) => c.props.accessibilityState.selected)).toEqual([false, false, true]);
  });

  it('tocar numa categoria avisa qual foi', async () => {
    const { container, aoSelecionar } = await desenhar('bolos');

    await act(async () => chip(container, 'Pães').props.onClick({}));
    expect(aoSelecionar).toHaveBeenCalledWith('paes');
  });

  it('tocar de novo na categoria marcada, ou em "Todas", volta para "Todas"', async () => {
    const { container, aoSelecionar } = await desenhar('bolos');

    await act(async () => chip(container, 'Bolos').props.onClick({}));
    expect(aoSelecionar).toHaveBeenLastCalledWith(undefined);

    await act(async () => chip(container, 'Todas').props.onClick({}));
    expect(aoSelecionar).toHaveBeenLastCalledWith(undefined);
  });
});
