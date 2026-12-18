import { act } from 'react';
import { StyleSheet } from 'react-native';
import { createRoot, type Root, type TestInstance } from 'test-renderer';

import { colors } from '@/theme';

import {
  avancarPreparo,
  comecarPreparo,
  encerrarPreparo,
  iniciarTimerDoPasso,
  minimizarPreparo,
  obterPreparo,
  pausarTimerDoPasso,
  retomarPreparo,
} from '../active-prep';
import type { EntradaDoPreparo } from '../active-state';
import { MiniCard } from '../components/mini-card';
import { cancelarAviso } from '../timer-feedback';

const mockPush = jest.fn();

jest.mock('expo-router', () => ({
  DefaultTheme: { colors: {} },
  router: { push: (...args: unknown[]) => mockPush(...args) },
}));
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

const entrada = (passos: EntradaDoPreparo['passos'], titulo = 'Pão de leite macio'): EntradaDoPreparo => ({
  receitaId: 7,
  titulo,
  quantidade: '16',
  versaoDaReceita: 'v1',
  passos,
});

const PASSOS = [
  { id: 1, titulo: 'Misture', duracaoSeg: null },
  { id: 2, titulo: 'Sove a massa', duracaoSeg: 600 },
  { id: 3, titulo: 'Asse', duracaoSeg: 1800 },
];

let raiz: Root;

async function desenhar() {
  raiz = createRoot();
  await act(async () => raiz.render(<MiniCard />));
  return raiz.container;
}

const esperar = (ms: number) => act(async () => jest.advanceTimersByTimeAsync(ms));
const textos = (tela: TestInstance) =>
  tela.queryAll((no) => no.type === 'Text').map((no) => no.children.join(''));
const card = (tela: TestInstance) => tela.queryAll((no) => no.props.role === 'button')[0];
const concluir = (tela: TestInstance) => tela.queryAll((no) => no.props.role === 'button')[1];
/** A caixa do card: contém a linha (botão de voltar e atalho verde) e a barra de segmentos. */
const caixa = (tela: TestInstance) => tela.children[0] as TestInstance;
const barraDe = (tela: TestInstance) => (caixa(tela).children[1] as TestInstance).children[0] as TestInstance;
const estilo = (no: TestInstance) => StyleSheet.flatten(no.props.style);

/** Começa o preparo e minimiza no passo pedido (1 a N). */
async function minimizadoNoPasso(passo: number, passos = PASSOS, titulo?: string) {
  comecarPreparo(entrada(passos, titulo));
  for (let i = 1; i < passo; i++) avancarPreparo();
  minimizarPreparo();
}

beforeEach(() => {
  jest.useFakeTimers({ now: 1_700_000_000_000 });
  encerrarPreparo();
  jest.clearAllMocks();
});

afterEach(async () => {
  await act(async () => raiz?.unmount());
  encerrarPreparo();
  jest.useRealTimers();
});

describe('MiniCard: quando aparece', () => {
  it('sem preparo, não desenha nada', async () => {
    const tela = await desenhar();

    expect(card(tela)).toBeUndefined();
  });

  it('com a tela do preparo aberta, não desenha nada', async () => {
    comecarPreparo(entrada(PASSOS));
    const tela = await desenhar();

    expect(card(tela)).toBeUndefined();
  });

  it('aparece ao minimizar e some ao retomar, encerrar e concluir', async () => {
    comecarPreparo(entrada(PASSOS));
    const tela = await desenhar();

    await act(async () => minimizarPreparo());
    expect(card(tela)).toBeDefined();

    await act(async () => retomarPreparo());
    expect(card(tela)).toBeUndefined();

    await act(async () => minimizarPreparo());
    await act(async () => encerrarPreparo());
    expect(card(tela)).toBeUndefined();
  });
});

describe('MiniCard: conteúdo', () => {
  it('com o timer rodando: selo, receita, passo e relógio', async () => {
    await minimizadoNoPasso(2);
    iniciarTimerDoPasso();
    const tela = await desenhar();
    await esperar(18_000);

    expect(textos(tela)).toEqual(['2/3', 'Pão de leite macio', 'Passo 2 · Sove a massa', '09:42']);
  });

  it('com o timer parado, mostra a duração inteira', async () => {
    await minimizadoNoPasso(2);
    const tela = await desenhar();

    expect(textos(tela)).toContain('10:00');
  });

  it('com o timer pausado, mostra o que falta e "pausado"', async () => {
    await minimizadoNoPasso(2);
    iniciarTimerDoPasso();
    const tela = await desenhar();
    await esperar(18_000);
    await act(async () => pausarTimerDoPasso());

    expect(textos(tela)).toEqual(
      expect.arrayContaining(['09:42', 'pausado']),
    );
  });

  it('passo sem timer: "Sem timer" no lugar do relógio', async () => {
    await minimizadoNoPasso(1);
    const tela = await desenhar();

    expect(textos(tela)).toEqual(['1/3', 'Pão de leite macio', 'Passo 1 · Misture', 'Sem timer']);
  });

  it('relógio de uma hora ou mais reserva mais largura, e o relógio curto tem a sua fixa', async () => {
    await minimizadoNoPasso(3, [
      { id: 1, titulo: 'A', duracaoSeg: 60 },
      { id: 2, titulo: 'B', duracaoSeg: 120 },
      { id: 3, titulo: 'Fermentar', duracaoSeg: 3600 },
    ]);
    const tela = await desenhar();
    const longo = tela.queryAll((no) => no.type === 'Text' && no.children.join('') === '1:00:00')[0];

    expect(estilo(longo.parent!).width).toBeGreaterThan(60);
  });

  it('nomes longos ficam em uma linha e o texto encolhe, não o relógio', async () => {
    await minimizadoNoPasso(
      2,
      [
        { id: 1, titulo: 'Misture', duracaoSeg: null },
        {
          id: 2,
          titulo: 'Sove a massa até ficar lisa e soltar das mãos, juntando a manteiga aos poucos',
          duracaoSeg: 600,
        },
      ],
      'Pão de leite macio com recheio cremoso de goiabada e queijo minas',
    );
    const tela = await desenhar();
    const textosDoCard = tela.queryAll((no) => no.type === 'Text');
    const [, receita, passo, relogio] = textosDoCard;

    expect(receita.props.numberOfLines).toBe(1);
    expect(passo.props.numberOfLines).toBe(1);
    expect(relogio.props.numberOfLines).toBe(1);
    expect(estilo(receita.parent!)).toMatchObject({ flex: 1, minWidth: 0 });
    expect(estilo(relogio.parent!).width).toBeGreaterThan(0);
    expect(estilo(relogio.parent!).flexShrink).toBe(0);
  });

  it('tem padding de 16, ao menos 44 de altura e não escala a fonte sem limite', async () => {
    await minimizadoNoPasso(2);
    const tela = await desenhar();
    const linha = caixa(tela).children[0] as TestInstance;

    expect(estilo(caixa(tela)).padding).toBe(16);
    expect(estilo(linha).minHeight).toBeGreaterThanOrEqual(44);
    expect(
      tela
        .queryAll((no) => no.type === 'Text')
        .every((no) => typeof no.props.maxFontSizeMultiplier === 'number'),
    ).toBe(true);
  });
});

describe('MiniCard: barra de segmentos', () => {
  it('um segmento por passo; os concluídos e o atual preenchidos', async () => {
    const seis = Array.from({ length: 6 }, (_, i) => ({
      id: i + 1,
      titulo: `Passo ${i + 1}`,
      duracaoSeg: null,
    }));
    await minimizadoNoPasso(3, seis);
    const tela = await desenhar();
    const cores = barraDe(tela).children.map((segmento) =>
      typeof segmento === 'string' ? '' : estilo(segmento).backgroundColor,
    );

    expect(cores).toEqual([
      colors.salvia,
      colors.salvia,
      colors.morango,
      `${colors.papel}33`,
      `${colors.papel}33`,
      `${colors.papel}33`,
    ]);
  });
});

describe('MiniCard: Tempo!', () => {
  // Um passo curto: o relógio avança de 250 em 250 ms, e cada tique redesenha o card.
  async function terminado() {
    await minimizadoNoPasso(2, [PASSOS[0], { ...PASSOS[1], duracaoSeg: 20 }, PASSOS[2]]);
    iniciarTimerDoPasso();
    const tela = await desenhar();
    await esperar(20_000);
    return tela;
  }

  it('vira o aviso: "Tempo! {passo}" e a dica, sem relógio', async () => {
    const tela = await terminado();

    expect(textos(tela)).toEqual(['Tempo! Sove a massa', 'Toque para voltar ao preparo']);
    expect(estilo(caixa(tela)).backgroundColor).toBe(colors.morango);
  });

  it('o aviso mantém a barra de segmentos, com o atual em destaque', async () => {
    const tela = await terminado();
    const cores = barraDe(tela).children.map((segmento) =>
      typeof segmento === 'string' ? '' : estilo(segmento).backgroundColor,
    );

    expect(cores[0]).toBe(colors.salvia);
    expect(cores[1]).toBe(colors.papel);
  });

  it('tocar silencia o alarme e volta ao preparo', async () => {
    const tela = await terminado();
    jest.mocked(cancelarAviso).mockClear();

    await act(async () => card(tela).props.onClick({}));

    expect(cancelarAviso).toHaveBeenCalled();
    expect(mockPush).toHaveBeenCalledWith({
      pathname: '/receita/[id]/preparo',
      params: { id: '7', quantidade: '16' },
    });
  });

  it('o nome acessível diz que o tempo acabou', async () => {
    const tela = await terminado();

    expect(card(tela).props.accessibilityLabel).toBe(
      'Tempo! Sove a massa. Preparo em andamento: Pão de leite macio. Toque para voltar ao preparo',
    );
  });
});

describe('MiniCard: toque e acessibilidade', () => {
  it('tocar em qualquer parte volta ao preparo, com a escala que ele já tinha', async () => {
    await minimizadoNoPasso(2);
    const tela = await desenhar();

    await act(async () => card(tela).props.onClick({}));

    expect(mockPush).toHaveBeenCalledWith({
      pathname: '/receita/[id]/preparo',
      params: { id: '7', quantidade: '16' },
    });
  });

  it('tem o botão de voltar, com o nome completo, e o atalho verde, sem região viva', async () => {
    await minimizadoNoPasso(2);
    iniciarTimerDoPasso();
    const tela = await desenhar();
    await esperar(18_000);

    expect(tela.queryAll((no) => no.props.role === 'button')).toHaveLength(2);
    expect(card(tela).props.accessibilityLabel).toBe(
      'Preparo em andamento. Pão de leite macio, passo 2 de 3, 9 minutos e 42 segundos restantes. Toque para voltar ao preparo',
    );
    expect(
      tela.queryAll(
        (no) =>
          no.props.accessibilityLiveRegion !== undefined || no.props['aria-live'] !== undefined,
      ),
    ).toHaveLength(0);
  });

  it.each([
    ['sem timer', 1, 'Preparo em andamento. Pão de leite macio, passo 1 de 3, sem timer neste passo. Toque para voltar ao preparo'],
    ['com o timer parado', 2, 'Preparo em andamento. Pão de leite macio, passo 2 de 3, timer parado em 10 minutos. Toque para voltar ao preparo'],
  ])('o nome acessível %s', async (_nome, passo, esperado) => {
    await minimizadoNoPasso(passo);
    const tela = await desenhar();

    expect(card(tela).props.accessibilityLabel).toBe(esperado);
  });

  it('o nome acessível de timer pausado diz o que falta', async () => {
    await minimizadoNoPasso(2);
    iniciarTimerDoPasso();
    const tela = await desenhar();
    await esperar(18_000);
    await act(async () => pausarTimerDoPasso());

    expect(card(tela).props.accessibilityLabel).toBe(
      'Preparo em andamento. Pão de leite macio, passo 2 de 3, timer pausado, 9 minutos e 42 segundos restantes. Toque para voltar ao preparo',
    );
  });
});

describe('MiniCard: atalho verde (concluir o passo)', () => {
  it('conclui o passo sem abrir o preparo e o card passa para o passo seguinte', async () => {
    await minimizadoNoPasso(2);
    const tela = await desenhar();

    await act(async () => concluir(tela).props.onClick({}));

    expect(obterPreparo()?.indice).toBe(2);
    expect(obterPreparo()?.minimizado).toBe(true);
    expect(textos(tela)).toContain('Passo 3 · Asse');
    expect(mockPush).not.toHaveBeenCalled();
  });

  it('o novo passo começa com o timer parado', async () => {
    await minimizadoNoPasso(2);
    iniciarTimerDoPasso();
    const tela = await desenhar();
    await esperar(5_000);

    await act(async () => concluir(tela).props.onClick({}));

    expect(textos(tela)).toContain('30:00');
    expect(estilo(barraDe(tela).children[2] as TestInstance).backgroundColor).toBe(colors.morango);
  });

  it('em "Tempo!" também conclui o passo e silencia o alarme', async () => {
    await minimizadoNoPasso(2, [PASSOS[0], { ...PASSOS[1], duracaoSeg: 20 }, PASSOS[2]]);
    iniciarTimerDoPasso();
    const tela = await desenhar();
    await esperar(20_000);
    jest.mocked(cancelarAviso).mockClear();

    await act(async () => concluir(tela).props.onClick({}));

    expect(cancelarAviso).toHaveBeenCalled();
    expect(obterPreparo()?.indice).toBe(2);
  });

  it('no último passo conclui a receita, limpa o preparo e abre a tela "pronta"', async () => {
    await minimizadoNoPasso(3);
    const tela = await desenhar();
    await esperar(95_000);

    await act(async () => concluir(tela).props.onClick({}));

    expect(obterPreparo()).toBeNull();
    expect(mockPush).toHaveBeenCalledWith({
      pathname: '/receita/[id]/pronta',
      params: { id: '7', quantidade: '16', duracaoSeg: '95' },
    });
  });

  it('o atalho tem nome próprio e não leva ao preparo', async () => {
    await minimizadoNoPasso(2);
    const tela = await desenhar();

    expect(concluir(tela).props.accessibilityLabel).toBe('Concluir passo 2: Sove a massa');
    await act(async () => concluir(tela).props.onClick({}));
    expect(mockPush).not.toHaveBeenCalled();
  });

  it('no último passo o nome é "Concluir receita"', async () => {
    await minimizadoNoPasso(3);
    const tela = await desenhar();

    expect(concluir(tela).props.accessibilityLabel).toBe('Concluir receita');
  });

  it('tocar na barra de segmentos volta ao preparo', async () => {
    await minimizadoNoPasso(2);
    const tela = await desenhar();

    await act(async () => barraDe(tela).parent!.props.onClick({}));

    expect(mockPush).toHaveBeenCalledTimes(1);
  });
});

