import { act } from 'react';
import { createRoot, type Root, type TestInstance } from 'test-renderer';

import type { Ingrediente } from '@/features/recipes/types';

import { comecarPreparo, encerrarPreparo, obterPreparo } from '../active-prep';
import { AVISO_OUTRO_PREPARO, type EntradaDoPreparo } from '../active-state';
import { CookButton } from '../components/cook-button';

const mockPush = jest.fn();
const mockAviso = jest.fn();

jest.mock('expo-router', () => ({
  DefaultTheme: { colors: {} },
  router: { push: (...args: unknown[]) => mockPush(...args) },
}));
jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));
jest.mock('@/components/toast', () => ({ useToast: () => mockAviso }));
jest.mock('@/features/bench/use-checklist', () => ({
  limparMarcacoes: jest.fn(),
  useChecklist: () => ({ marcados: new Set<number>() }),
}));
jest.mock('@/components/confirm-modal', () => {
  const { View } = jest.requireActual('react-native');
  return {
    ConfirmModal: ({
      visivel,
      titulo,
      onCancelar,
    }: {
      visivel: boolean;
      titulo: string;
      onCancelar: () => void;
    }) =>
      visivel ? <View accessibilityLabel={titulo} testID="aviso-de-itens" onClick={onCancelar} /> : null,
  };
});
jest.mock('../timer-feedback', () => ({ avisarFimDoTempo: jest.fn(), cancelarAviso: jest.fn() }));
jest.mock('../timer-notifications', () => ({
  agendarFim: jest.fn(async () => null),
  cancelar: jest.fn(async () => undefined),
  cancelarTudo: jest.fn(async () => undefined),
  configurarNotificacoes: jest.fn(async () => undefined),
  pedirPermissao: jest.fn(async () => true),
}));

const ingredientes = [
  { id: 1, nome: 'Farinha' },
  { id: 2, nome: 'Leite' },
] as Ingrediente[];

const preparoDe = (receitaId: number): EntradaDoPreparo => ({
  receitaId,
  titulo: 'Receita',
  quantidade: '16',
  versaoDaReceita: 'v1',
  passos: [{ id: 1, titulo: 'Misture', duracaoSeg: null }],
});

let raiz: Root;

async function desenhar(itens: Ingrediente[] = []) {
  raiz = createRoot();
  await act(async () =>
    raiz.render(
      <CookButton receitaId={7} ingredientes={itens} quantidade={8} />,
    ),
  );
  return raiz.container;
}

const botao = (tela: TestInstance) => tela.queryAll((no) => no.props.role === 'button')[0];
const apertar = (tela: TestInstance) => act(async () => botao(tela).props.onClick({}));

beforeEach(() => {
  encerrarPreparo();
  jest.clearAllMocks();
});

afterEach(async () => {
  await act(async () => raiz?.unmount());
  encerrarPreparo();
});

describe('CookButton', () => {
  it('sem preparo ativo, abre o preparo com a escala da Bancada', async () => {
    const tela = await desenhar();

    await apertar(tela);

    expect(mockPush).toHaveBeenCalledWith({
      pathname: '/receita/[id]/preparo',
      params: { id: '7', quantidade: '8' },
    });
    expect(mockAviso).not.toHaveBeenCalled();
  });

  it('sem preparo ativo, ainda avisa dos itens por separar antes de começar', async () => {
    const tela = await desenhar(ingredientes);

    await apertar(tela);
    expect(mockPush).not.toHaveBeenCalled();
    expect(tela.queryAll((no) => no.props.testID === 'aviso-de-itens')).toHaveLength(1);

    await act(async () => tela.queryAll((no) => no.props.testID === 'aviso-de-itens')[0].props.onClick({}));
    expect(mockPush).toHaveBeenCalledTimes(1);
  });

  it('com o preparo desta receita em andamento, retoma: ignora a escala nova e os itens por separar', async () => {
    comecarPreparo(preparoDe(7));
    const tela = await desenhar(ingredientes);

    await apertar(tela);

    expect(mockPush).toHaveBeenCalledWith({
      pathname: '/receita/[id]/preparo',
      params: { id: '7', quantidade: '16' },
    });
    expect(tela.queryAll((no) => no.props.testID === 'aviso-de-itens')).toHaveLength(0);
    expect(mockAviso).not.toHaveBeenCalled();
  });

  it('com o preparo de outra receita, não começa e mostra o aviso', async () => {
    comecarPreparo(preparoDe(8));
    const tela = await desenhar();

    await apertar(tela);

    expect(mockPush).not.toHaveBeenCalled();
    expect(mockAviso).toHaveBeenCalledWith(AVISO_OUTRO_PREPARO);
    expect(obterPreparo()?.receitaId).toBe(8);
  });

  it('sem passos, o botão fica desabilitado e não faz nada', async () => {
    raiz = createRoot();
    await act(async () =>
      raiz.render(<CookButton receitaId={7} ingredientes={[]} quantidade={8} desabilitado />),
    );

    expect(botao(raiz.container).props.accessibilityState).toMatchObject({ disabled: true });
  });
});
