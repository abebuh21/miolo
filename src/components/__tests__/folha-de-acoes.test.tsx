import { act } from 'react';
import { StyleSheet } from 'react-native';
import { createRoot, type TestInstance } from 'test-renderer';

import { layout } from '@/theme';

import { FolhaDeAcoes } from '../folha-de-acoes';

jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));
jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
}));

const aoFechar = jest.fn();
const aoEscolher = jest.fn();

async function desenhar() {
  const raiz = createRoot();
  await act(async () =>
    raiz.render(
      <FolhaDeAcoes
        visivel
        titulo="Foto de perfil"
        acoes={[{ rotulo: 'Escolher da galeria', aoTocar: aoEscolher }]}
        onFechar={aoFechar}
      />,
    ),
  );
  return raiz.container;
}

const porRotulo = (tela: TestInstance, rotulo: string) =>
  tela.queryAll((no) => no.props.accessibilityLabel === rotulo && no.props.onClick)[0];

beforeEach(() => {
  jest.clearAllMocks();
  jest.useFakeTimers();
});
afterEach(() => jest.useRealTimers());

describe('FolhaDeAcoes', () => {
  it('tem a margem lateral única das folhas, de 20 px', async () => {
    const tela = await desenhar();
    const [dialogo] = tela.queryAll((no) => no.props.role === 'dialog');

    expect(layout.sheetPadding).toBe(20);
    expect(StyleSheet.flatten(dialogo.props.style).paddingHorizontal).toBe(layout.sheetPadding);
  });

  it('tem a barrinha "Fechar" no topo e o "Cancelar" no fim', async () => {
    const tela = await desenhar();

    expect(porRotulo(tela, 'Fechar')).toBeDefined();
    expect(porRotulo(tela, 'Cancelar')).toBeDefined();
  });

  it('a barrinha fecha, e o "Cancelar" fecha na hora', async () => {
    const tela = await desenhar();

    await act(async () => porRotulo(tela, 'Cancelar').props.onClick({}));
    expect(aoFechar).toHaveBeenCalledTimes(1);

    await act(async () => porRotulo(tela, 'Fechar').props.onClick({}));
    await act(async () => jest.advanceTimersByTimeAsync(400));
    expect(aoFechar).toHaveBeenCalledTimes(2);
  });

  it('o gesto de escape do leitor de tela também fecha', async () => {
    const tela = await desenhar();
    const [dialogo] = tela.queryAll((no) => no.props.role === 'dialog');

    await act(async () => dialogo.props.onAccessibilityEscape());
    await act(async () => jest.advanceTimersByTimeAsync(400));
    expect(aoFechar).toHaveBeenCalledTimes(1);
  });

  it('uma ação toca sem fechar sozinha', async () => {
    const tela = await desenhar();

    await act(async () => porRotulo(tela, 'Escolher da galeria').props.onClick({}));
    expect(aoEscolher).toHaveBeenCalledTimes(1);
    expect(aoFechar).not.toHaveBeenCalled();
  });
});
