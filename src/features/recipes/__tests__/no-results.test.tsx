import { act } from 'react';
import { StyleSheet } from 'react-native';
import { createRoot, type TestInstance } from 'test-renderer';

import { NoSwaps } from '@/features/swaps/no-swaps';

import { EmptyNotebook, NoResults } from '../components/shelf-states';

jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));
jest.mock('react-native-svg', () => {
  const { View } = jest.requireActual('react-native');
  const Vazio = () => <View />;
  return new Proxy({ __esModule: true }, { get: (alvo, chave) => (chave in alvo ? alvo[chave as never] : Vazio) });
});

const raizDe = (tela: TestInstance) => tela.queryAll((no) => StyleSheet.flatten(no.props.style)?.minHeight === 400)[0];

describe('NoResults: posição do botão', () => {
  const alturas = (tela: TestInstance) =>
    tela
      .queryAll((no) => typeof StyleSheet.flatten(no.props.style)?.height === 'number')
      .map((no) => StyleSheet.flatten(no.props.style).height);

  it('tem a mesma estrutura do caderno vazio, então o botão cai onde cai o "Criar minha receita"', async () => {
    const vazio = createRoot();
    const sem = createRoot();
    await act(async () => vazio.render(<EmptyNotebook onExplorar={jest.fn()} onCriar={jest.fn()} />));
    await act(async () => sem.render(<NoResults onLimpar={jest.fn()} />));

    // A lupa e a mensagem são um pouco menores (176 e 84) para compensar a linha de filtros que só
    // esta tela tem, e há um vão de 60 no lugar do "Explorar".
    expect(alturas(vazio.container)).toEqual(expect.arrayContaining([200, 108]));
    expect(alturas(sem.container)).toEqual(expect.arrayContaining([176, 84, 60]));
  });
});

describe('NoSwaps: posição', () => {
  it('centraliza a mensagem no espaço da lista e deixa o botão bem abaixo dela', async () => {
    const raiz = createRoot();
    await act(async () => raiz.render(<NoSwaps onLimpar={jest.fn()} />));
    const estilo = StyleSheet.flatten(raizDe(raiz.container).props.style);

    expect(estilo.justifyContent).toBe('center');
    expect(estilo.gap).toBeGreaterThanOrEqual(48);
  });
});

describe.each([
  ['NoResults', (aoLimpar: () => void) => <NoResults onLimpar={aoLimpar} />],
  ['NoSwaps', (aoLimpar: () => void) => <NoSwaps onLimpar={aoLimpar} />],
])('%s', (_nome, montar) => {
  it('o título e a descrição ficam juntos, e o botão limpa os filtros', async () => {
    const aoLimpar = jest.fn();
    const raiz = createRoot();
    await act(async () => raiz.render(montar(aoLimpar)));
    const [titulo] = raiz.container.queryAll((no) => no.props.role === 'heading');
    const botao = raiz.container.queryAll((no) => no.props.role === 'button')[0];

    expect(titulo.parent?.children.length).toBe(2);
    await act(async () => botao.props.onClick({}));
    expect(aoLimpar).toHaveBeenCalledTimes(1);
  });
});
