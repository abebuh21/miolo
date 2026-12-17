import { act } from 'react';
import { StyleSheet } from 'react-native';
import { createRoot, type TestInstance } from 'test-renderer';

import type { UnidadeDeMedida } from '@/features/measures/units';

import { UnitChips } from '../unit-chips';

jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));
jest.mock('react-native-svg', () => {
  const { View } = jest.requireActual('react-native');
  const Vazio = () => <View testID="degrade" />;
  return { __esModule: true, default: Vazio, Defs: Vazio, LinearGradient: Vazio, Rect: Vazio, Stop: Vazio };
});

const aoSelecionar = jest.fn();

async function desenhar(selecionada: UnidadeDeMedida = 'ml') {
  const raiz = createRoot();
  await act(async () => raiz.render(<UnitChips selecionada={selecionada} onSelecionar={aoSelecionar} />));
  return raiz.container;
}

const chips = (tela: TestInstance) => tela.queryAll((no) => no.props.role === 'radio');
const textos = (no: TestInstance) =>
  no.queryAll((n) => n.type === 'Text').map((n) => n.children.join(''));

beforeEach(() => jest.clearAllMocks());

describe('UnitChips', () => {
  it('mostra g, ml, xícara, col. sopa e col. chá, num grupo de opções', async () => {
    const tela = await desenhar();

    expect(tela.queryAll((no) => no.props.role === 'radiogroup')).toHaveLength(1);
    expect(chips(tela).map((c) => textos(c)[0])).toEqual(['g', 'ml', 'xícara', 'col. sopa', 'col. chá']);
  });

  it('só o chip escolhido informa "selecionado" e ganha o check', async () => {
    const tela = await desenhar('xícara');

    expect(chips(tela).map((c) => c.props.accessibilityState.selected)).toEqual([
      false,
      false,
      true,
      false,
      false,
    ]);
    const checks = chips(tela).map((c) => c.queryAll((no) => no.props['aria-hidden'] === true).length);
    expect(checks).toEqual([0, 0, 1, 0, 0]);
  });

  it('os chips têm nome falado por extenso', async () => {
    const tela = await desenhar();

    expect(chips(tela).map((c) => c.props.accessibilityLabel)).toEqual([
      'gramas',
      'mililitros',
      'xícara',
      'colher de sopa',
      'colher de chá',
    ]);
  });

  it('tocar num chip escolhe a unidade', async () => {
    const tela = await desenhar();

    await act(async () => chips(tela)[3].props.onClick({}));
    expect(aoSelecionar).toHaveBeenCalledWith('colher de sopa');
  });

  it('cada chip tem pelo menos 44 px de altura', async () => {
    const tela = await desenhar();

    for (const chip of chips(tela)) {
      expect(StyleSheet.flatten(chip.props.style).height).toBeGreaterThanOrEqual(44);
    }
  });
});
