import { act } from 'react';
import { StyleSheet } from 'react-native';
import { createRoot, type TestInstance } from 'test-renderer';

import { ingredienteVazio } from '../../../form-state';
import { FormContext } from '../form-context';
import { IngredientCard } from '../ingredient-card';

jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));
jest.mock('react-native-svg', () => {
  const { View } = jest.requireActual('react-native');
  const Vazio = () => <View />;
  return { __esModule: true, default: Vazio, Defs: Vazio, LinearGradient: Vazio, Rect: Vazio, Stop: Vazio };
});
jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
}));
jest.mock('@/components/accessibility-focus', () => ({ focarNoAcessivel: jest.fn() }));

const contexto = {
  erros: {},
  registrarBloco: jest.fn(),
  registrarFoco: jest.fn(),
  aoFocar: jest.fn(),
  avancar: jest.fn(),
  ultimoCampo: '',
};
const aoMudar = jest.fn();

async function desenhar() {
  const raiz = createRoot();
  await act(async () =>
    raiz.render(
      <FormContext value={contexto}>
        <IngredientCard
          ingrediente={ingredienteVazio()}
          numero={1}
          unico={false}
          onMudar={aoMudar}
          onRemover={jest.fn()}
        />
      </FormContext>,
    ),
  );
  return raiz.container;
}

const botao = (tela: TestInstance) =>
  tela.queryAll((no) => no.props.accessibilityLabel === 'Escolher da lista o nome do ingrediente 1')[0];
const dialogo = (tela: TestInstance) => tela.queryAll((no) => no.props.role === 'dialog');
const textos = (tela: TestInstance) =>
  tela.queryAll((n) => n.type === 'Text').map((n) => n.children.join(''));

beforeEach(() => {
  jest.clearAllMocks();
  jest.useFakeTimers();
});
afterEach(() => jest.useRealTimers());

describe('IngredientCard: escolher da lista', () => {
  it('tem o botão de 36 px dentro do campo Nome, com o fundo miolo a 55%', async () => {
    const tela = await desenhar();
    const estilo = StyleSheet.flatten(botao(tela).props.style);

    expect(botao(tela).props.role).toBe('button');
    expect(estilo).toMatchObject({ width: 36, height: 36, backgroundColor: '#F3DFC18C' });
  });

  it('a folha começa fechada e o botão a abre, com os ingredientes das trocas e a dica', async () => {
    const tela = await desenhar();
    expect(dialogo(tela)).toHaveLength(0);

    await act(async () => botao(tela).props.onClick({}));

    expect(dialogo(tela)).toHaveLength(1);
    expect(textos(tela)).toEqual(
      expect.arrayContaining([
        'Escolher ingrediente',
        'Açúcar de confeiteiro',
        'Não achou? Arraste para baixo e digite o nome no campo.',
      ]),
    );
    expect(textos(tela)).toEqual(expect.arrayContaining(['Todos', 'Ovos', 'Laticínios', 'Açúcares']));
  });

  it('escolher um ingrediente preenche o nome e fecha a folha', async () => {
    const tela = await desenhar();
    await act(async () => botao(tela).props.onClick({}));

    const linha = tela.queryAll((no) => no.props.accessibilityLabel === 'Açúcar mascavo' && no.props.onClick)[0];
    await act(async () => linha.props.onClick({}));
    await act(async () => jest.advanceTimersByTimeAsync(400));

    expect(aoMudar).toHaveBeenCalledWith({ nome: 'Açúcar mascavo', unidade: 'g' });
    expect(dialogo(tela)).toHaveLength(0);
  });
});
