import { act } from 'react';
import { StyleSheet } from 'react-native';
import { createRoot, type TestInstance } from 'test-renderer';

import { layout } from '@/theme';

import { ARRASTO_PARA_FECHAR, deveFecharAoArrastar, SheetHandle } from '../sheet-handle';

async function desenhar(onPress = jest.fn(), gestos = {}) {
  const raiz = createRoot();
  await act(async () => raiz.render(<SheetHandle onPress={onPress} gestos={gestos} />));
  const botao = raiz.container.queryAll((no) => no.props.role === 'button')[0];
  return { botao, onPress, container: raiz.container };
}

const estilo = (no: TestInstance) => StyleSheet.flatten(no.props.style);

describe('SheetHandle', () => {
  it('é um botão "Fechar" para o leitor de tela, com a dica do arrasto', async () => {
    const { botao } = await desenhar();

    expect(botao.props.accessibilityLabel).toBe('Fechar');
    expect(botao.props.accessibilityHint).toBe('Também dá para arrastar a barra para baixo');
  });

  it('a barra tem 48 × 5 px e fica centralizada', async () => {
    const { botao } = await desenhar();
    const barra = botao.children[0] as TestInstance;

    expect(layout.handleWidth).toBe(48);
    expect(layout.handleHeight).toBe(5);
    expect(estilo(barra)).toMatchObject({ width: 48, height: 5 });
    expect(estilo(botao).alignItems).toBe('center');
  });

  it('o contêiner ocupa a largura toda e tem pelo menos 44 px de altura para pegar', async () => {
    const { botao, container } = await desenhar();
    const zona = container.queryAll((no) => no.props.style?.width === '100%')[0];

    expect(estilo(zona)).toMatchObject({ width: '100%', height: layout.touchTarget });
    expect(estilo(botao).flex).toBe(1);
  });

  it('o toque avisa', async () => {
    const { botao, onPress } = await desenhar();

    await act(async () => botao.props.onClick({}));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('passa os gestos de arrasto para a zona', async () => {
    const aoComecar = jest.fn();
    const { container } = await desenhar(jest.fn(), { onTouchStart: aoComecar });
    const zona = container.queryAll((no) => typeof no.props.onTouchStart === 'function')[0];

    zona.props.onTouchStart({});
    expect(aoComecar).toHaveBeenCalledTimes(1);
  });
});

describe('deveFecharAoArrastar', () => {
  it('fecha a partir do limite, ou com uma puxada rápida', () => {
    expect(deveFecharAoArrastar(ARRASTO_PARA_FECHAR - 1)).toBe(false);
    expect(deveFecharAoArrastar(ARRASTO_PARA_FECHAR)).toBe(true);
    expect(deveFecharAoArrastar(10, 1)).toBe(true);
    expect(deveFecharAoArrastar(-50)).toBe(false);
  });
});
