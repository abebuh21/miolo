import { act } from 'react';
import { createRoot } from 'test-renderer';

import type { Ingrediente } from '@/features/recipes/types';

import { ChecklistItem } from '../checklist-item';

jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));
jest.mock('react-native-svg', () => {
  const { View } = jest.requireActual('react-native');
  const Vazio = ({ children }: { children?: React.ReactNode }) => <View>{children}</View>;
  const Risco = ({ d }: { d: string }) => <View accessibilityLabel={d} testID="risco" />;
  return { __esModule: true, default: Vazio, Line: Vazio, Path: Risco };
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

const INGREDIENTE = {
  nome: 'Farinha de trigo peneirada em temperatura ambiente',
  quantidade: 200,
  unidade: 'g',
  escala: true,
  substituto: null,
} as unknown as Ingrediente;

describe('ChecklistItem', () => {
  it('risca cada linha do nome só até onde o texto da linha vai', async () => {
    const raiz = createRoot();
    await act(async () =>
      raiz.render(<ChecklistItem ingrediente={INGREDIENTE} marcado onAlternar={() => undefined} />),
    );
    const nome = raiz.container.queryAll((no) => typeof no.props.onTextLayout === 'function')[0];

    await act(async () =>
      nome.props.onTextLayout({
        nativeEvent: {
          lines: [
            { x: 0, y: 0, width: 200, height: 20 },
            { x: 0, y: 20, width: 50, height: 20 },
          ],
        },
      }),
    );

    const riscos = raiz.container
      .queryAll((no) => no.props.testID === 'risco')
      .map((no) => Number(/C(\S+) /.exec(no.props.accessibilityLabel)?.[1]));
    expect(riscos).toHaveLength(2);
    expect(riscos[0]).toBeGreaterThan(riscos[1] * 3);
  });
});
