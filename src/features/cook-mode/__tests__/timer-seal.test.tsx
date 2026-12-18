import { act } from 'react';
import { StyleSheet } from 'react-native';
import { createRoot, type Root, type TestInstance } from 'test-renderer';

import { colors } from '@/theme';

import {
  comecarPreparo,
  encerrarPreparo,
  iniciarTimerDoPasso,
  obterPreparo,
  pausarTimerDoPasso,
} from '../active-prep';
import type { EntradaDoPreparo } from '../active-state';
import { SeloDoTimer } from '../components/timer-seal';

jest.mock('@/features/bench/use-checklist', () => ({ limparMarcacoes: jest.fn() }));
jest.mock('../timer-feedback', () => ({ avisarFimDoTempo: jest.fn(), cancelarAviso: jest.fn() }));
jest.mock('../timer-notifications', () => ({
  agendarFim: jest.fn(async () => null),
  cancelar: jest.fn(async () => undefined),
  cancelarTudo: jest.fn(async () => undefined),
  configurarNotificacoes: jest.fn(async () => undefined),
  pedirPermissao: jest.fn(async () => true),
}));

const entrada = (duracaoSeg: number | null): EntradaDoPreparo => ({
  receitaId: 7,
  titulo: 'Pão',
  quantidade: '8',
  versaoDaReceita: 'v1',
  passos: [{ id: 1, titulo: 'Sove', duracaoSeg }],
});

let raiz: Root;

async function desenhar() {
  raiz = createRoot();
  await act(async () => raiz.render(<SeloDoTimer />));
  return raiz.container;
}

const esperar = (ms: number) => act(async () => jest.advanceTimersByTimeAsync(ms));
const textos = (tela: TestInstance) =>
  tela.queryAll((no) => no.type === 'Text').map((no) => no.children.join(''));
const fundo = (tela: TestInstance) => StyleSheet.flatten((tela.children[0] as TestInstance).props.style).backgroundColor;

beforeEach(() => {
  jest.useFakeTimers({ now: 1_700_000_000_000 });
  encerrarPreparo();
});

afterEach(async () => {
  await act(async () => raiz?.unmount());
  encerrarPreparo();
  jest.useRealTimers();
});

describe('SeloDoTimer', () => {
  it('com o timer rodando, mostra o que falta e "rodando", e o relógio anda', async () => {
    comecarPreparo(entrada(600));
    iniciarTimerDoPasso();
    const tela = await desenhar();
    await esperar(18_000);

    expect(textos(tela)).toEqual(['09:42 rodando']);

    await esperar(2_000);
    expect(textos(tela)).toEqual(['09:40 rodando']);
  });

  it('com o timer pausado, mostra o que falta e "pausado"', async () => {
    comecarPreparo(entrada(600));
    iniciarTimerDoPasso();
    const tela = await desenhar();
    await esperar(18_000);
    await act(async () => pausarTimerDoPasso());

    expect(textos(tela)).toEqual(['09:42 pausado']);
    await esperar(5_000);
    expect(textos(tela)).toEqual(['09:42 pausado']);
  });

  it('passo sem timer ou com o timer parado: não mostra o selo', async () => {
    comecarPreparo(entrada(null));
    const semTimer = await desenhar();
    expect(semTimer.children).toHaveLength(0);

    await act(async () => raiz.unmount());
    encerrarPreparo();
    comecarPreparo(entrada(600));
    const parado = await desenhar();
    expect(parado.children).toHaveLength(0);
  });

  it('sem preparo, não mostra nada', async () => {
    const tela = await desenhar();

    expect(tela.children).toHaveLength(0);
  });

  it('quando o tempo acaba, vira o aviso coral "Tempo!"', async () => {
    comecarPreparo(entrada(20));
    iniciarTimerDoPasso();
    const tela = await desenhar();
    expect(fundo(tela)).toBe(colors.miolo);

    await esperar(20_000);

    expect(textos(tela)).toEqual(['Tempo!']);
    expect(fundo(tela)).toBe(colors.morango);
  });

  it('não é região viva: o leitor de tela não lê o relógio a cada segundo', async () => {
    comecarPreparo(entrada(600));
    iniciarTimerDoPasso();
    const tela = await desenhar();

    expect(
      tela.queryAll(
        (no) =>
          no.props.accessibilityLiveRegion !== undefined ||
          no.props['aria-live'] !== undefined ||
          no.props.role === 'timer' ||
          no.props.role === 'alert',
      ),
    ).toHaveLength(0);
  });

  it('só lê o timer: não o altera', async () => {
    comecarPreparo(entrada(600));
    iniciarTimerDoPasso();
    const antes = obterPreparo()?.timer;
    await desenhar();

    expect(obterPreparo()?.timer).toBe(antes);
  });
});
