import { act } from 'react';
import { createRoot, type Root, type TestInstance } from 'test-renderer';

import type { Ingrediente } from '@/features/recipes/types';

import { comecarPreparo, encerrarPreparo, obterPreparo } from '../active-prep';
import type { EntradaDoPreparo } from '../active-state';
import { cancelar, cancelarTudo } from '../timer-notifications';
import { CookButton } from '../components/cook-button';

const mockPush = jest.fn();
const mockLimparMarcacoes = jest.fn();
const mockSilenciar = jest.fn();

jest.mock('expo-router', () => ({
  DefaultTheme: { colors: {} },
  router: { push: (...args: unknown[]) => mockPush(...args) },
}));
jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));
jest.mock('@/features/bench/use-checklist', () => ({
  limparMarcacoes: (...args: unknown[]) => mockLimparMarcacoes(...args),
  useChecklist: () => ({ marcados: new Set<number>() }),
}));
jest.mock('@/components/confirm-modal', () => {
  const { View } = jest.requireActual('react-native');
  // Um modal por título, com um nó para cada saída: o botão principal, o secundário e o voltar do Android.
  return {
    ConfirmModal: ({
      visivel,
      titulo,
      mensagem,
      onConfirmar,
      onCancelar,
      onVoltar,
    }: {
      visivel: boolean;
      titulo: string;
      mensagem: string;
      onConfirmar: () => void;
      onCancelar: () => void;
      onVoltar?: () => void;
    }) =>
      visivel ? (
        <View testID="modal" accessibilityLabel={titulo} accessibilityHint={mensagem}>
          <View testID="principal" onClick={onConfirmar} />
          <View testID="secundario" onClick={onCancelar} />
          <View testID="voltar" onClick={onVoltar ?? onCancelar} />
        </View>
      ) : null,
  };
});
jest.mock('../timer-feedback', () => ({
  avisarFimDoTempo: jest.fn(),
  cancelarAviso: () => mockSilenciar(),
}));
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

const preparoDe = (receitaId: number, titulo = 'Pão de leite macio'): EntradaDoPreparo => ({
  receitaId,
  titulo,
  quantidade: '16',
  versaoDaReceita: 'v1',
  passos: [
    { id: 1, titulo: 'Misture', duracaoSeg: null },
    { id: 2, titulo: 'Sove', duracaoSeg: 600 },
    { id: 3, titulo: 'Asse', duracaoSeg: 1800 },
  ],
});

let raiz: Root;

async function desenhar(itens: Ingrediente[] = []) {
  raiz = createRoot();
  await act(async () =>
    raiz.render(
      <CookButton receitaId={7} titulo="Bolo de cenoura" ingredientes={itens} quantidade={8} />,
    ),
  );
  return raiz.container;
}

const botao = (tela: TestInstance) => tela.queryAll((no) => no.props.role === 'button')[0];
const apertar = (tela: TestInstance) => act(async () => botao(tela).props.onClick({}));
const modais = (tela: TestInstance) => tela.queryAll((no) => no.props.testID === 'modal');
const modal = (tela: TestInstance, titulo: string) =>
  modais(tela).find((no) => no.props.accessibilityLabel === titulo);
const saida = (no: TestInstance, qual: 'principal' | 'secundario' | 'voltar') =>
  act(async () => no.queryAll((n) => n.props.testID === qual)[0].props.onClick({}));

const PERGUNTA = 'Já tem um preparo em andamento';

beforeEach(() => {
  encerrarPreparo();
  jest.clearAllMocks();
});

afterEach(async () => {
  await act(async () => raiz?.unmount());
  encerrarPreparo();
});

describe('CookButton', () => {
  it('sem preparo ativo, abre o preparo com a escala da Bancada, sem modal', async () => {
    const tela = await desenhar();

    await apertar(tela);

    expect(mockPush).toHaveBeenCalledWith({
      pathname: '/receita/[id]/preparo',
      params: { id: '7', quantidade: '8' },
    });
    expect(modais(tela)).toHaveLength(0);
  });

  it('sem preparo ativo, ainda avisa dos itens por separar antes de começar', async () => {
    const tela = await desenhar(ingredientes);

    await apertar(tela);
    expect(mockPush).not.toHaveBeenCalled();
    expect(modais(tela)).toHaveLength(1);

    await saida(modais(tela)[0], 'secundario');
    expect(mockPush).toHaveBeenCalledTimes(1);
  });

  it('com o preparo desta receita em andamento, retoma: ignora a escala nova, os itens e o modal', async () => {
    comecarPreparo(preparoDe(7));
    const tela = await desenhar(ingredientes);

    await apertar(tela);

    expect(mockPush).toHaveBeenCalledWith({
      pathname: '/receita/[id]/preparo',
      params: { id: '7', quantidade: '16' },
    });
    expect(modais(tela)).toHaveLength(0);
  });

  it('sem passos, o botão fica desabilitado e não faz nada', async () => {
    raiz = createRoot();
    await act(async () =>
      raiz.render(
        <CookButton receitaId={7} titulo="Bolo" ingredientes={[]} quantidade={8} desabilitado />,
      ),
    );

    expect(botao(raiz.container).props.accessibilityState).toMatchObject({ disabled: true });
  });
});

describe('CookButton: preparo de outra receita', () => {
  async function comOutroPreparo(itens: Ingrediente[] = []) {
    comecarPreparo(preparoDe(8));
    avancar();
    jest.clearAllMocks(); // o setup já cancelou avisos do passo anterior
    return desenhar(itens);
  }
  const avancar = () => jest.requireActual('../active-prep').avancarPreparo();

  it('pergunta, com os nomes e o passo certos, e não começa nem encerra nada', async () => {
    const tela = await comOutroPreparo();

    await apertar(tela);

    const pergunta = modal(tela, PERGUNTA)!;
    expect(pergunta.props.accessibilityHint).toBe(
      'Pão de leite macio está no passo 2 de 3. Volte a ele ou encerre para começar o Bolo de cenoura.',
    );
    expect(mockPush).not.toHaveBeenCalled();
    expect(obterPreparo()?.receitaId).toBe(8);
  });

  it('"Voltar ao preparo" retoma o preparo ativo, silencia o alarme e fecha o modal', async () => {
    const tela = await comOutroPreparo();
    await apertar(tela);

    await saida(modal(tela, PERGUNTA)!, 'principal');

    expect(mockPush).toHaveBeenCalledWith({
      pathname: '/receita/[id]/preparo',
      params: { id: '8', quantidade: '16' },
    });
    expect(mockSilenciar).toHaveBeenCalled();
    expect(modais(tela)).toHaveLength(0);
    expect(obterPreparo()?.receitaId).toBe(8);
  });

  it('"Encerrar e começar este" encerra o antigo, limpa as marcações dele e abre o novo', async () => {
    const tela = await comOutroPreparo();
    await apertar(tela);

    await saida(modal(tela, PERGUNTA)!, 'secundario');

    expect(obterPreparo()).toBeNull();
    expect(cancelarTudo).toHaveBeenCalled();
    expect(mockLimparMarcacoes).toHaveBeenCalledWith(8);
    expect(mockPush).toHaveBeenCalledWith({
      pathname: '/receita/[id]/preparo',
      params: { id: '7', quantidade: '8' },
    });
    expect(modais(tela)).toHaveLength(0);
  });

  it('"Encerrar e começar este" ainda avisa dos itens por separar da receita nova', async () => {
    const tela = await comOutroPreparo(ingredientes);
    await apertar(tela);

    await saida(modal(tela, PERGUNTA)!, 'secundario');

    expect(obterPreparo()).toBeNull();
    expect(mockPush).not.toHaveBeenCalled();
    expect(modal(tela, PERGUNTA)).toBeUndefined();
    expect(modais(tela)).toHaveLength(1);

    await saida(modais(tela)[0], 'secundario');
    expect(mockPush).toHaveBeenCalledTimes(1);
  });

  it('o voltar do Android só fecha o modal: o preparo segue e nada abre', async () => {
    const tela = await comOutroPreparo();
    await apertar(tela);

    await saida(modal(tela, PERGUNTA)!, 'voltar');

    expect(modais(tela)).toHaveLength(0);
    expect(obterPreparo()?.receitaId).toBe(8);
    expect(mockPush).not.toHaveBeenCalled();
    expect(cancelarTudo).not.toHaveBeenCalled();
    expect(cancelar).not.toHaveBeenCalled();
  });

  it('se o preparo acaba por outro caminho com o modal aberto, o modal fecha sozinho', async () => {
    const tela = await comOutroPreparo();
    await apertar(tela);
    expect(modais(tela)).toHaveLength(1);

    await act(async () => encerrarPreparo());
    expect(modais(tela)).toHaveLength(0);

    // E não volta quando outra receita começa depois.
    await act(async () => {
      comecarPreparo(preparoDe(9));
    });
    expect(modais(tela)).toHaveLength(0);
  });
});
