import { act } from 'react';
import { createRoot, type Root, type TestInstance } from 'test-renderer';

import {
  comecarPreparo,
  encerrarPreparo,
  minimizarPreparo,
  retomarPreparo,
} from '../active-prep';
import type { EntradaDoPreparo } from '../active-state';
import { MiniCardDasAbas } from '../components/mini-card-tabs';

jest.mock('expo-router', () => ({ DefaultTheme: { colors: {} }, router: { push: jest.fn() } }));
jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));
jest.mock('@/features/bench/use-checklist', () => ({ limparMarcacoes: jest.fn() }));
jest.mock('../timer-feedback', () => ({ avisarFimDoTempo: jest.fn(), cancelarAviso: jest.fn() }));
jest.mock('../timer-notifications', () => ({
  agendarFim: jest.fn(async () => null),
  cancelar: jest.fn(async () => undefined),
  cancelarTudo: jest.fn(async () => undefined),
  configurarNotificacoes: jest.fn(async () => undefined),
  pedirPermissao: jest.fn(async () => true),
}));

const entrada: EntradaDoPreparo = {
  receitaId: 7,
  titulo: 'Pão de leite macio',
  quantidade: '16',
  versaoDaReceita: 'v1',
  passos: [{ id: 1, titulo: 'Misture', duracaoSeg: null }],
};

let raiz: Root;

async function desenhar(rota: string) {
  raiz = createRoot();
  await act(async () => raiz.render(<MiniCardDasAbas rota={rota} />));
  return raiz.container;
}

const card = (tela: TestInstance) =>
  tela.queryAll((no) => String(no.props.accessibilityLabel ?? '').includes('Toque para voltar ao preparo'));

beforeEach(() => {
  encerrarPreparo();
});

afterEach(async () => {
  await act(async () => raiz?.unmount());
  encerrarPreparo();
});

describe('MiniCardDasAbas', () => {
  it.each(['index', 'trocas', 'calculadora'])('com o preparo minimizado, aparece na aba %s', async (rota) => {
    comecarPreparo(entrada);
    minimizarPreparo();

    expect(card(await desenhar(rota))).toHaveLength(1);
  });

  it('com o preparo minimizado, não aparece no perfil', async () => {
    const rota = 'perfil';
    comecarPreparo(entrada);
    minimizarPreparo();

    expect(card(await desenhar(rota))).toHaveLength(0);
  });

  it.each(['index', 'trocas', 'calculadora', 'perfil'])(
    'sem preparo, não aparece em %s',
    async (rota) => {
      expect(card(await desenhar(rota))).toHaveLength(0);
    },
  );

  it('com a tela do preparo aberta, não aparece nem deixa espaço', async () => {
    comecarPreparo(entrada);
    const tela = await desenhar('index');

    expect(card(tela)).toHaveLength(0);
    expect(tela.queryAll((no) => no.type === 'View')).toHaveLength(0);
  });

  it('aparece ao minimizar e some ao retomar ou encerrar, sem trocar de aba', async () => {
    comecarPreparo(entrada);
    const tela = await desenhar('index');

    await act(async () => minimizarPreparo());
    expect(card(tela)).toHaveLength(1);

    await act(async () => retomarPreparo());
    expect(card(tela)).toHaveLength(0);

    await act(async () => minimizarPreparo());
    await act(async () => encerrarPreparo());
    expect(card(tela)).toHaveLength(0);
  });
});
