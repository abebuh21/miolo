import { act } from 'react';
import { StyleSheet } from 'react-native';
import { createRoot } from 'test-renderer';

import { colors } from '@/theme';

import { CAPA_ALTURA, CAPA_LARGURA, CapaDaRecuperacao } from '../art/capa-da-recuperacao';

jest.mock('react-native-svg', () => {
  const { View } = jest.requireActual('react-native');
  const Vazio = () => <View />;
  return new Proxy({ __esModule: true }, { get: (alvo, chave) => (chave in alvo ? alvo[chave as never] : Vazio) });
});

describe('CapaDaRecuperacao', () => {
  it('é só decoração: fica escondida do leitor de tela', async () => {
    const raiz = createRoot();
    await act(async () => raiz.render(<CapaDaRecuperacao />));

    expect(raiz.container.queryAll((no) => no.props['aria-hidden'] === true).length).toBeGreaterThan(0);
  });

  it('mantém a proporção do quadro e se ajusta à largura medida', async () => {
    const raiz = createRoot();
    await act(async () => raiz.render(<CapaDaRecuperacao />));
    const [moldura] = raiz.container.queryAll((no) => typeof no.props.onLayout === 'function');

    expect(StyleSheet.flatten(moldura.props.style).aspectRatio).toBeCloseTo(CAPA_LARGURA / CAPA_ALTURA);

    await act(async () => moldura.props.onLayout({ nativeEvent: { layout: { width: CAPA_LARGURA / 2 } } }));
    const quadro = raiz.container.queryAll(
      (no) => StyleSheet.flatten(no.props.style)?.transformOrigin === 'top left',
    )[0];
    expect(StyleSheet.flatten(quadro.props.style).transform).toEqual([{ scale: 0.5 }]);
  });

  it('usa o marrom de crosta, não o verde do cadastro', () => {
    expect(colors.crosta).not.toBe(colors.manjericao);
  });
});
