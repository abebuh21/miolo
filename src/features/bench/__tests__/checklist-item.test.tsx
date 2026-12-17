import { act } from 'react';
import { StyleSheet } from 'react-native';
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

  it('usa o texto e a fala da apresentação no rótulo e no botão da quantidade', async () => {
    const raiz = createRoot();
    await act(async () =>
      raiz.render(
        <ChecklistItem
          ingrediente={{ ...INGREDIENTE, nome: 'Açúcar', quantidade: 80 }}
          marcado={false}
          onAlternar={() => undefined}
          onCalcular={() => undefined}
          apresentacao={{ texto: '⅓ xícara', falado: 'um terço de xícara' }}
        />,
      ),
    );

    const caixa = raiz.container.queryAll((no) => no.props.accessibilityRole === 'checkbox')[0];
    const botao = raiz.container.queryAll((no) => no.props.accessibilityHint === 'Abre o cálculo pelo que você tem')[0];
    const escritos = raiz.container.queryAll((no) => no.type === 'Text').map((no) => no.children.join(''));
    expect(caixa.props.accessibilityLabel).toBe('Açúcar, um terço de xícara');
    expect(botao.props.accessibilityLabel).toBe('Calcular por Açúcar: um terço de xícara');
    expect(escritos).toContain('⅓ xícara');
    expect(escritos).not.toContain('80 g');
  });

  it('o nome quebra e cede espaço; a quantidade não encolhe', async () => {
    const raiz = createRoot();
    await act(async () =>
      raiz.render(
        <ChecklistItem
          ingrediente={{ ...INGREDIENTE, nome: 'Fermento biológico seco', quantidade: 10 }}
          marcado={false}
          onAlternar={() => undefined}
          onCalcular={() => undefined}
          apresentacao={{ texto: '1 col. sopa', falado: 'uma colher de sopa' }}
        />,
      ),
    );

    const [toggle] = raiz.container.queryAll((no) => no.props.accessibilityRole === 'checkbox');
    const [quantidade] = raiz.container.queryAll((no) => typeof no.props.accessibilityHint === 'string');
    const estiloDoToggle = StyleSheet.flatten(toggle.props.style);
    expect(estiloDoToggle).toMatchObject({ flex: 1, minWidth: 0 });
    expect(StyleSheet.flatten(quantidade.props.style).flexShrink).toBe(0);
  });
});
