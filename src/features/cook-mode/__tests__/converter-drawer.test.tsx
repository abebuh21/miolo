import { act } from 'react';
import { StyleSheet } from 'react-native';
import { createRoot, type Root, type TestInstance } from 'test-renderer';

import { ARRASTO_PARA_FECHAR, deveFecharAoArrastar } from '@/components/sheet-handle';
import { colors } from '@/theme';

import { comecarPreparo, encerrarPreparo, iniciarTimerDoPasso, obterPreparo } from '../active-prep';
import type { EntradaDoPreparo } from '../active-state';
import { ConverterDrawer } from '../components/converter-drawer';

import type { IngredienteDaGaveta } from '../drawer-ingredients';

const mockFocar = jest.fn();

jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));
jest.mock('react-native-svg', () => {
  const { View } = jest.requireActual('react-native');
  const Vazio = () => <View />;
  return { __esModule: true, default: Vazio, Defs: Vazio, LinearGradient: Vazio, Rect: Vazio, Stop: Vazio };
});
jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 34, left: 0, right: 0 }),
}));
jest.mock('@/components/accessibility-focus', () => ({
  focarNoAcessivel: (elemento: unknown) => mockFocar(elemento),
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

const LISTA: IngredienteDaGaveta[] = [
  { id: 1, nome: 'Fermento biológico seco', valor: '10', unidade: 'g' },
  { id: 2, nome: 'Açúcar', valor: '2', unidade: 'colher de sopa' },
  { id: 3, nome: 'Leite', valor: '500', unidade: 'ml' },
];

const aoFechar = jest.fn();
let raiz: Root;

async function desenhar(ingredientes: readonly IngredienteDaGaveta[] = LISTA, visivel = true) {
  raiz = createRoot();
  await act(async () =>
    raiz.render(<ConverterDrawer visivel={visivel} ingredientes={ingredientes} onFechar={aoFechar} />),
  );
  return raiz.container;
}

const textos = (tela: TestInstance) =>
  tela.queryAll((no) => no.type === 'Text').map((no) => no.children.join(''));
const chips = (tela: TestInstance, grupo: string) =>
  tela
    .queryAll((no) => no.props.role === 'radiogroup' && no.props.accessibilityLabel === grupo)[0]
    ?.queryAll((no) => no.props.role === 'radio') ?? [];
const nomeDoChip = (chip: TestInstance) => chip.props.accessibilityLabel as string;
const marcado = (lista: TestInstance[]) =>
  lista.find((c) => c.props.accessibilityState.selected)?.props.accessibilityLabel;
const campo = (tela: TestInstance) =>
  tela.queryAll((no) => no.props.accessibilityLabel === 'Valor a converter')[0];
const botao = (tela: TestInstance, nome: string) =>
  tela.queryAll((no) => no.props.role === 'button' && no.props.accessibilityLabel === nome)[0];
const tocar = (no: TestInstance) => act(async () => no.props.onClick({}));
const digitar = (tela: TestInstance, texto: string) =>
  act(async () => campo(tela).props.onChangeText(texto));
const resultados = (tela: TestInstance) => textos(tela).filter((t) => t.startsWith('≈'));
const unidades = (tela: TestInstance) => chips(tela, 'Unidade');
const arrastar = async (tela: TestInstance, distancia: number) => {
  const zona = tela.queryAll((no) => typeof no.props.onTouchStart === 'function')[0];
  const evento = (pageY: number) => ({ nativeEvent: { pageY } });
  await act(async () => zona.props.onTouchStart(evento(100)));
  await act(async () => zona.props.onTouchMove(evento(100 + distancia / 2)));
  await act(async () => zona.props.onTouchEnd(evento(100 + distancia)));
};
const fundoDosChips = (no: TestInstance) => StyleSheet.flatten(no.props.style).backgroundColor;

beforeEach(() => {
  jest.clearAllMocks();
  encerrarPreparo();
});

afterEach(async () => {
  await act(async () => raiz?.unmount());
  encerrarPreparo();
  jest.useRealTimers();
});

describe('ConverterDrawer: conteúdo', () => {
  it('é um diálogo "Conversor de medidas", com o título "Conversor" e a seção "DA RECEITA"', async () => {
    const tela = await desenhar();
    const dialogo = tela.queryAll((no) => no.props.role === 'dialog')[0];

    expect(dialogo.props['aria-label']).toBe('Conversor de medidas');
    expect(dialogo.props.accessibilityViewIsModal).toBe(true);
    expect(textos(tela)).toEqual(expect.arrayContaining(['Conversor', 'DA RECEITA']));
    expect(tela.queryAll((no) => no.props.role === 'heading')[0].children.join('')).toBe('Conversor');
  });

  it('lista os ingredientes da receita como chips, com o primeiro selecionado', async () => {
    const tela = await desenhar();
    const ingredientes = chips(tela, 'Ingrediente da receita');

    expect(ingredientes.map(nomeDoChip)).toEqual(['Fermento biológico seco', 'Açúcar', 'Leite']);
    expect(marcado(ingredientes)).toBe('Fermento biológico seco');
  });

  it('o primeiro ingrediente já vem preenchido com a quantidade da receita, na unidade dela', async () => {
    const tela = await desenhar();

    expect(campo(tela).props.value).toBe('10');
    expect(marcado(unidades(tela))).toBe('gramas');
    expect(resultados(tela)).toHaveLength(4);
    expect(resultados(tela)).toEqual(['≈ 1', '≈ 3', '≈ ¹⁄₁₆', '≈ 15 ml']); // os valores do G4
  });

  it('tem as cinco unidades, as quatro caixas e a nota de valores aproximados, sem "Referência rápida"', async () => {
    const tela = await desenhar();

    expect(unidades(tela).map(nomeDoChip)).toEqual([
      'gramas',
      'mililitros',
      'xícara',
      'colher de sopa',
      'colher de chá',
    ]);
    expect(textos(tela).filter((t) => ['Colher de sopa', 'Colher de chá', 'Xícara'].includes(t))).toHaveLength(3);
    expect(textos(tela)).toContain(
      'Valores aproximados: o peso depende do ingrediente e de como ele é medido.',
    );
    expect(textos(tela).join(' ')).not.toMatch(/Referência rápida/);
    expect(textos(tela)).not.toContain('EQUIVALE A');
  });

  it('não oferece a escolha de ingrediente por busca', async () => {
    const tela = await desenhar();

    expect(tela.queryAll((no) => no.props.accessibilityLabel === 'Buscar ingrediente')).toHaveLength(0);
    expect(tela.queryAll((no) => String(no.props.accessibilityLabel ?? '').startsWith('Ingrediente:'))).toHaveLength(0);
  });
});

describe('ConverterDrawer: cores', () => {
  it('o chip escolhido, de ingrediente e de unidade, é o coral do botão "+"; os outros ficam de papel', async () => {
    const tela = await desenhar();
    const marcados = [...chips(tela, 'Ingrediente da receita'), ...unidades(tela)].filter(
      (c) => c.props.accessibilityState.selected,
    );
    const outros = [...chips(tela, 'Ingrediente da receita'), ...unidades(tela)].filter(
      (c) => !c.props.accessibilityState.selected,
    );

    expect(marcados).toHaveLength(2);
    expect(marcados.every((c) => fundoDosChips(c) === colors.morango)).toBe(true);
    expect(outros.every((c) => fundoDosChips(c) === colors.papel)).toBe(true);
  });
});

describe('ConverterDrawer: uso', () => {
  it('trocar de ingrediente preenche o valor e a unidade da receita', async () => {
    const tela = await desenhar();

    await tocar(chips(tela, 'Ingrediente da receita')[2]);

    expect(marcado(chips(tela, 'Ingrediente da receita'))).toBe('Leite');
    expect(campo(tela).props.value).toBe('500');
    expect(marcado(unidades(tela))).toBe('mililitros');
  });

  it('ingrediente medido em colher também vem com a quantidade da receita, na unidade dela', async () => {
    const tela = await desenhar();
    await tocar(chips(tela, 'Ingrediente da receita')[2]);

    await tocar(chips(tela, 'Ingrediente da receita')[1]);

    expect(campo(tela).props.value).toBe('2');
    expect(marcado(unidades(tela))).toBe('colher de sopa');
  });

  it('a pessoa pode editar o valor e o resultado acompanha', async () => {
    const tela = await desenhar();
    const antes = resultados(tela);

    await digitar(tela, '20');

    expect(campo(tela).props.value).toBe('20');
    expect(resultados(tela)).not.toEqual(antes);
    expect(resultados(tela)).toContain('≈ 30 ml');
  });

  it('trocar a unidade recalcula, e depois trocar de ingrediente volta para os dados da receita', async () => {
    const tela = await desenhar();

    await tocar(unidades(tela)[2]);
    expect(marcado(unidades(tela))).toBe('xícara');
    await digitar(tela, '2');

    await tocar(chips(tela, 'Ingrediente da receita')[2]);
    expect(campo(tela).props.value).toBe('500');
    expect(marcado(unidades(tela))).toBe('mililitros');
  });

  it('valor inválido mostra o aviso do conversor', async () => {
    const tela = await desenhar();

    await digitar(tela, 'abc');

    expect(tela.queryAll((no) => no.props.role === 'alert')).toHaveLength(1);
  });

  it('o resultado é uma frase só, em região viva discreta', async () => {
    const tela = await desenhar();
    const regioes = tela.queryAll((no) => no.props.accessibilityLiveRegion === 'polite');

    expect(regioes).toHaveLength(1);
    expect(regioes[0].props.accessible).toBe(true);
  });

  it('o campo tem teclado decimal e a lista rola sem perder o toque quando o teclado abre', async () => {
    const tela = await desenhar();

    expect(campo(tela).props.keyboardType).toBe('decimal-pad');
    expect(
      tela.queryAll((no) => no.props.keyboardShouldPersistTaps === 'handled').length,
    ).toBeGreaterThan(0);
  });
});

describe('ConverterDrawer: sem ingredientes elegíveis', () => {
  it('mostra a mensagem e só o botão de fechar', async () => {
    const tela = await desenhar([]);

    expect(textos(tela)).toContain(
      'Nenhum ingrediente desta receita tem medida conhecida. Use a aba Calculadora.',
    );
    expect(campo(tela)).toBeUndefined();
    expect(chips(tela, 'Ingrediente da receita')).toHaveLength(0);
    expect(botao(tela, 'Fechar')).toBeDefined();
  });
});

describe('ConverterDrawer: fechar e abrir', () => {
  it('não tem botão "Fechar" escrito: a barrinha do topo é que fecha', async () => {
    const tela = await desenhar();

    expect(textos(tela)).not.toContain('Fechar');
    expect(botao(tela, 'Fechar').props.accessibilityHint).toBe(
      'Também dá para arrastar a barra para baixo',
    );
  });

  it('tocar na barrinha fecha, para quem não arrasta', async () => {
    jest.useFakeTimers();
    const tela = await desenhar();

    await tocar(botao(tela, 'Fechar'));
    await act(async () => jest.advanceTimersByTimeAsync(400));

    expect(aoFechar).toHaveBeenCalledTimes(1);
  });

  it('arrastar a barrinha para baixo até o limite fecha a gaveta, uma vez só', async () => {
    jest.useFakeTimers();
    const tela = await desenhar();

    await arrastar(tela, ARRASTO_PARA_FECHAR + 40);
    await act(async () => jest.advanceTimersByTimeAsync(400));

    expect(aoFechar).toHaveBeenCalledTimes(1);
  });

  it('arrastar pouco, ou para cima, solta e a gaveta volta ao lugar', async () => {
    jest.useFakeTimers();
    const tela = await desenhar();

    await arrastar(tela, ARRASTO_PARA_FECHAR - 20);
    await arrastar(tela, -120);
    await act(async () => jest.advanceTimersByTimeAsync(600));

    expect(aoFechar).not.toHaveBeenCalled();
    expect(campo(tela)).toBeDefined();
  });

  it('a regra do arrasto: só fecha a partir do limite', () => {
    expect(deveFecharAoArrastar(ARRASTO_PARA_FECHAR - 1)).toBe(false);
    expect(deveFecharAoArrastar(ARRASTO_PARA_FECHAR)).toBe(true);
    expect(deveFecharAoArrastar(-50)).toBe(false);
  });

  it('o gesto de escape do leitor de tela (iOS) também fecha', async () => {
    jest.useFakeTimers();
    const tela = await desenhar();
    const dialogo = tela.queryAll((no) => no.props.role === 'dialog')[0];

    await act(async () => dialogo.props.onAccessibilityEscape());
    await act(async () => jest.advanceTimersByTimeAsync(400));

    expect(aoFechar).toHaveBeenCalledTimes(1);
  });

  it('a barrinha tem área de toque de pelo menos 44 px de altura', async () => {
    const tela = await desenhar();
    const zona = tela.queryAll((no) => typeof no.props.onTouchStart === 'function')[0];

    expect(StyleSheet.flatten(zona.props.style).height).toBeGreaterThanOrEqual(44);
  });

  it('fecha pelo toque no fundo, que não entra na árvore de acessibilidade', async () => {
    const tela = await desenhar();
    const fundo = tela.queryAll((no) => no.props['aria-hidden'] === true && typeof no.props.onClick === 'function')[0];

    expect(fundo.props.importantForAccessibility).toBe('no');
    await tocar(fundo);

    expect(aoFechar).toHaveBeenCalledTimes(1);
  });

  it('fecha pelo botão voltar do Android', async () => {
    const tela = await desenhar();
    const modal = tela.queryAll((no) => typeof no.props.onRequestClose === 'function')[0];

    act(() => modal.props.onRequestClose());

    expect(aoFechar).toHaveBeenCalledTimes(1);
  });

  it('ao abrir, leva o foco do leitor de tela para o título', async () => {
    jest.useFakeTimers();
    await desenhar();
    expect(mockFocar).not.toHaveBeenCalled();

    await act(async () => jest.advanceTimersByTimeAsync(400));

    expect(mockFocar).toHaveBeenCalledTimes(1);
  });

  it('fechada, não desenha nada; e cada abertura recomeça do primeiro ingrediente', async () => {
    const tela = await desenhar();
    await tocar(chips(tela, 'Ingrediente da receita')[2]);
    await digitar(tela, '999');

    await act(async () =>
      raiz.render(<ConverterDrawer visivel={false} ingredientes={LISTA} onFechar={aoFechar} />),
    );
    expect(campo(tela)).toBeUndefined();

    await act(async () =>
      raiz.render(<ConverterDrawer visivel ingredientes={LISTA} onFechar={aoFechar} />),
    );
    expect(marcado(chips(tela, 'Ingrediente da receita'))).toBe('Fermento biológico seco');
    expect(campo(tela).props.value).toBe('10');
    expect(marcado(unidades(tela))).toBe('gramas');
  });
});

describe('ConverterDrawer: o preparo por baixo', () => {
  const entrada: EntradaDoPreparo = {
    receitaId: 7,
    titulo: 'Pão',
    quantidade: '8',
    versaoDaReceita: 'v1',
    passos: [{ id: 1, titulo: 'Sove', duracaoSeg: 600 }],
  };

  it('abrir, usar e fechar a gaveta não mexe no timer, e o selo segue o relógio', async () => {
    jest.useFakeTimers({ now: 1_700_000_000_000 });
    comecarPreparo(entrada);
    iniciarTimerDoPasso();
    const tela = await desenhar();
    await act(async () => jest.advanceTimersByTimeAsync(18_000));
    expect(textos(tela)).toContain('09:42 rodando');

    await tocar(chips(tela, 'Ingrediente da receita')[1]);
    await digitar(tela, '5');
    await act(async () => jest.advanceTimersByTimeAsync(2_000));
    expect(textos(tela)).toContain('09:40 rodando');

    await act(async () => raiz.render(<ConverterDrawer visivel={false} ingredientes={LISTA} onFechar={aoFechar} />));
    await act(async () => jest.advanceTimersByTimeAsync(3_000));

    const preparo = obterPreparo();
    expect(preparo?.indice).toBe(0);
    expect(preparo?.timer?.status).toBe('rodando');
    expect(preparo?.timer?.restanteMs).toBeLessThanOrEqual(595_000);
  });

  it('com o tempo acabando de dentro da gaveta, o selo vira "Tempo!"', async () => {
    jest.useFakeTimers({ now: 1_700_000_000_000 });
    comecarPreparo({ ...entrada, passos: [{ id: 1, titulo: 'Sove', duracaoSeg: 20 }] });
    iniciarTimerDoPasso();
    const tela = await desenhar();

    await act(async () => jest.advanceTimersByTimeAsync(20_000));

    expect(textos(tela)).toContain('Tempo!');
    expect(obterPreparo()?.timer?.status).toBe('terminado');
  });
});
