import { act } from 'react';
import { Text } from 'react-native';
import { createRoot, type TestInstance } from 'test-renderer';

import { ChipCarousel } from '../chip-carousel';

jest.mock('react-native-svg', () => {
  const { View } = jest.requireActual('react-native');
  const Vazio = () => <View testID="degrade" />;
  return { __esModule: true, default: Vazio, Defs: Vazio, LinearGradient: Vazio, Rect: Vazio, Stop: Vazio };
});

async function desenhar() {
  const raiz = createRoot();
  await act(async () =>
    raiz.render(
      <ChipCarousel fundo="#FAF2E4">
        <Text>um</Text>
      </ChipCarousel>,
    ),
  );
  return raiz.container;
}

const degrade = (tela: TestInstance) => tela.queryAll((no) => no.props.testID === 'degrade');
const rolagem = (tela: TestInstance) => tela.queryAll((no) => typeof no.props.onScroll === 'function')[0];
const faixa = (tela: TestInstance) =>
  tela.queryAll((no) => typeof no.props.onLayout === 'function' && no !== rolagem(tela))[0];

async function medir(tela: TestInstance, visivel: number, total: number) {
  await act(async () => faixa(tela).props.onLayout({ nativeEvent: { layout: { width: visivel } } }));
  await act(async () => rolagem(tela).props.onContentSizeChange(total, 44));
}

describe('ChipCarousel', () => {
  it('não mostra o degradê quando todos os chips cabem', async () => {
    const tela = await desenhar();
    await medir(tela, 300, 280);

    expect(degrade(tela)).toHaveLength(0);
  });

  it('mostra o degradê enquanto ainda há o que rolar e o tira no fim da rolagem', async () => {
    const tela = await desenhar();
    await medir(tela, 300, 500);
    expect(degrade(tela).length).toBeGreaterThan(0);

    await act(async () => rolagem(tela).props.onScroll({ nativeEvent: { contentOffset: { x: 200 } } }));
    expect(degrade(tela)).toHaveLength(0);
  });
});
