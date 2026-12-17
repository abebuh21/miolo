import { act } from 'react';
import { StyleSheet } from 'react-native';
import { createRoot, type TestInstance } from 'test-renderer';

import { MeasureModeSelector } from '../components/measure-mode-selector';
import type { ModoDeMedida } from '../measure-mode';

const aoMudar = jest.fn();

async function desenhar(modo: ModoDeMedida) {
  const raiz = createRoot();
  await act(async () => raiz.render(<MeasureModeSelector modo={modo} onMudar={aoMudar} />));
  return raiz.container;
}

const opcoes = (tela: TestInstance) => tela.queryAll((no) => no.props.role === 'radio');
const texto = (no: TestInstance) => no.queryAll((n) => n.type === 'Text')[0].children.join('');

beforeEach(() => jest.clearAllMocks());

describe('MeasureModeSelector', () => {
  it('mostra Original e Medidas caseiras, num grupo com nome', async () => {
    const tela = await desenhar('original');

    const grupo = tela.queryAll((no) => no.props.role === 'radiogroup');
    expect(grupo).toHaveLength(1);
    expect(grupo[0].props.accessibilityLabel).toBe('Unidade das quantidades');
    expect(opcoes(tela).map(texto)).toEqual(['Original', 'Medidas caseiras']);
  });

  it.each([
    ['original', [true, false]],
    ['caseiras', [false, true]],
  ] as const)('com o modo %s, só a opção dele está marcada', async (modo, marcadas) => {
    const tela = await desenhar(modo);

    expect(opcoes(tela).map((o) => o.props.accessibilityState.checked)).toEqual(marcadas);
  });

  it('tocar numa opção pede o modo dela', async () => {
    const tela = await desenhar('original');

    await act(async () => opcoes(tela)[1].props.onClick({}));
    expect(aoMudar).toHaveBeenCalledWith('caseiras');

    await act(async () => opcoes(tela)[0].props.onClick({}));
    expect(aoMudar).toHaveBeenLastCalledWith('original');
  });

  it('cada opção tem pelo menos 44 px de altura', async () => {
    const tela = await desenhar('original');

    for (const opcao of opcoes(tela)) {
      expect(StyleSheet.flatten(opcao.props.style).minHeight).toBeGreaterThanOrEqual(44);
    }
  });
});
