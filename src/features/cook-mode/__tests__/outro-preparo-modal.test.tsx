import { act } from 'react';
import { createRoot, type Root } from 'test-renderer';

import { avancarPreparo, comecarPreparo, encerrarPreparo } from '../active-prep';
import type { EntradaDoPreparo } from '../active-state';
import { mensagemDoOutroPreparo, OutroPreparoModal } from '../components/outro-preparo-modal';


jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));
jest.mock('@/components/confirm-modal', () => ({
  ConfirmModal: (props: Record<string, unknown>) => {
    mockPropsDoModal(props);
    return null;
  },
}));
jest.mock('@/features/bench/use-checklist', () => ({ limparMarcacoes: jest.fn() }));
jest.mock('../timer-feedback', () => ({ avisarFimDoTempo: jest.fn(), cancelarAviso: jest.fn() }));
jest.mock('../timer-notifications', () => ({
  agendarFim: jest.fn(async () => null),
  cancelar: jest.fn(async () => undefined),
  cancelarTudo: jest.fn(async () => undefined),
  configurarNotificacoes: jest.fn(async () => undefined),
  pedirPermissao: jest.fn(async () => true),
}));

let propsDoModal: Record<string, any> | null = null;
function mockPropsDoModal(props: Record<string, unknown>) {
  propsDoModal = props;
}

const entrada = (receitaId: number, titulo: string): EntradaDoPreparo => ({
  receitaId,
  titulo,
  quantidade: '8',
  versaoDaReceita: 'v1',
  passos: [
    { id: 1, titulo: 'Misture', duracaoSeg: null },
    { id: 2, titulo: 'Asse', duracaoSeg: 1800 },
    { id: 3, titulo: 'Sirva', duracaoSeg: null },
  ],
});

const aoVoltar = jest.fn();
const aoEncerrar = jest.fn();
const aoFechar = jest.fn();

let raiz: Root;

async function desenhar(visivel = true, receitaId = 7) {
  raiz = createRoot();
  await act(async () =>
    raiz.render(
      <OutroPreparoModal
        visivel={visivel}
        receitaId={receitaId}
        tituloDaReceita="Bolo de cenoura"
        onVoltarAoPreparo={aoVoltar}
        onEncerrarEComecar={aoEncerrar}
        onFechar={aoFechar}
      />,
    ),
  );
}

beforeEach(() => {
  encerrarPreparo();
  propsDoModal = null;
  jest.clearAllMocks();
});

afterEach(async () => {
  await act(async () => raiz?.unmount());
  encerrarPreparo();
});

describe('mensagemDoOutroPreparo', () => {
  it('diz onde o preparo está e o que ficaria no lugar, sem mexer nos nomes', () => {
    expect(mensagemDoOutroPreparo('Pão de leite macio', 2, 6, 'Bolo de cenoura')).toBe(
      'Pão de leite macio está no passo 2 de 6. Volte a ele ou encerre para começar o Bolo de cenoura.',
    );
    expect(mensagemDoOutroPreparo('Torta', 1, 3, 'a Pizza')).toBe(
      'Torta está no passo 1 de 3. Volte a ele ou encerre para começar o a Pizza.',
    );
  });
});

describe('OutroPreparoModal', () => {
  it('com o preparo de outra receita, mostra o texto e os botões do protótipo', async () => {
    comecarPreparo(entrada(8, 'Pão de leite macio'));
    avancarPreparo();
    await desenhar();

    expect(propsDoModal).toMatchObject({
      visivel: true,
      titulo: 'Já tem um preparo em andamento',
      mensagem:
        'Pão de leite macio está no passo 2 de 3. Volte a ele ou encerre para começar o Bolo de cenoura.',
      rotuloConfirmar: 'Voltar ao preparo',
      rotuloCancelar: 'Encerrar e começar este',
    });
  });

  it('o botão principal volta ao preparo e o secundário encerra e começa', async () => {
    comecarPreparo(entrada(8, 'Pão de leite macio'));
    await desenhar();

    propsDoModal!.onConfirmar();
    expect(aoVoltar).toHaveBeenCalledTimes(1);
    propsDoModal!.onCancelar();
    expect(aoEncerrar).toHaveBeenCalledTimes(1);
    expect(aoFechar).not.toHaveBeenCalled();
  });

  it('só os botões fecham: o toque no fundo não, e o voltar do Android só fecha o modal', async () => {
    comecarPreparo(entrada(8, 'Pão de leite macio'));
    await desenhar();

    expect(propsDoModal!.fecharAoTocarFora).toBe(false);
    expect(propsDoModal!.tomDaAcaoPrincipal).toBe('positivo');
    propsDoModal!.onVoltar();
    expect(aoFechar).toHaveBeenCalledTimes(1);
    expect(aoVoltar).not.toHaveBeenCalled();
    expect(aoEncerrar).not.toHaveBeenCalled();
  });

  it('não abre enquanto ninguém pede', async () => {
    comecarPreparo(entrada(8, 'Pão de leite macio'));
    await desenhar(false);

    expect(propsDoModal!.visivel).toBe(false);
    expect(aoFechar).not.toHaveBeenCalled();
  });

  it('sem preparo ativo, não abre e avisa que acabou', async () => {
    await desenhar();

    expect(propsDoModal!.visivel).toBe(false);
    expect(aoFechar).toHaveBeenCalled();
  });

  it('com o preparo da própria receita, não pergunta nada', async () => {
    comecarPreparo(entrada(7, 'Bolo de cenoura'));
    await desenhar();

    expect(propsDoModal!.visivel).toBe(false);
  });

  it('se o preparo acaba com o modal aberto, ele fecha sozinho', async () => {
    comecarPreparo(entrada(8, 'Pão de leite macio'));
    await desenhar();
    expect(propsDoModal!.visivel).toBe(true);

    await act(async () => encerrarPreparo());

    expect(propsDoModal!.visivel).toBe(false);
    expect(aoFechar).toHaveBeenCalled();
  });
});
