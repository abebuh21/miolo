import { act } from 'react';
import { createRoot, type TestInstance } from 'test-renderer';

import Calculadora from '@/app/(tabs)/calculadora';

import { MENSAGEM_DE_VALOR_INVALIDO } from '../calculate';
import { CalculatorScreen } from '../calculator-screen';
import { Conversor } from '../converter';
import { ATRASO_DO_ANUNCIO_MS } from '../result-card';

// A primeira renderização, sem cache, passa dos 5 s padrão.
jest.setTimeout(30_000);

jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));
jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
}));
jest.mock('react-native-svg', () => {
  const { View } = jest.requireActual('react-native');
  const Vazio = () => <View />;
  return { __esModule: true, default: Vazio, Defs: Vazio, LinearGradient: Vazio, Rect: Vazio, Stop: Vazio };
});

// O anúncio do resultado espera um tempo sem digitar; com relógio falso, nenhum temporizador sobra.
beforeEach(() => jest.useFakeTimers());
afterEach(() => {
  jest.clearAllTimers();
  jest.useRealTimers();
});

async function desenhar(tela: React.ReactElement = <CalculatorScreen />) {
  const raiz = createRoot();
  await act(async () => raiz.render(tela));
  return raiz.container;
}

const textos = (no: TestInstance) =>
  no.queryAll((n) => n.type === 'Text').map((n) => n.children.join(''));
const campo = (t: TestInstance) =>
  t.queryAll((no) => no.props.accessibilityLabel === 'Valor a converter')[0];
const porRotulo = (t: TestInstance, rotulo: string) =>
  t.queryAll((no) => no.props.accessibilityLabel === rotulo && no.props.onClick)[0];
const regiao = (t: TestInstance) =>
  t.queryAll((no) => no.props.accessibilityLiveRegion === 'polite' && no.props.accessible)[0];
const buscar = (t: TestInstance) =>
  t.queryAll((no) => no.props.accessibilityLabel === 'Buscar ingrediente')[0];
const alertas = (t: TestInstance) => t.queryAll((no) => no.props.role === 'alert');
const caixas = (t: TestInstance) => textos(regiao(t));

async function digitar(t: TestInstance, texto: string) {
  await act(async () => campo(t).props.onChangeText(texto));
}
async function escolherIngrediente(t: TestInstance, busca: string, nome: string) {
  await act(async () => porRotulo(t, 'Ingrediente: Óleo vegetal').props.onClick({}));
  await act(async () => buscar(t).props.onChangeText(busca));
  await act(async () => porRotulo(t, nome).props.onClick({}));
}

describe('Calculadora', () => {
  it('a rota mostra a tela do conversor', async () => {
    const tela = await desenhar(<Calculadora />);

    expect(textos(tela)).toEqual(expect.arrayContaining(['Conversor de medidas', 'Sem medidor? A gente te ajuda!']));
  });

  it('abre em 100 ml de óleo vegetal, com os valores do protótipo', async () => {
    const tela = await desenhar();

    expect(textos(tela)).toEqual(
      expect.arrayContaining([
        'Óleo vegetal',
        'toque para trocar o ingrediente',
        'EQUIVALE A',
        'Valores aproximados: o peso depende do ingrediente e de como ele é medido.',
      ]),
    );
    expect(campo(tela).props.value).toBe('100');
    expect(caixas(tela)).toEqual([
      'Colher de sopa',
      '≈ 6⅔',
      'Colher de chá',
      '≈ 20',
      'Xícara',
      '≈ 0,4',
      'Peso',
      '≈ 91 g',
    ]);
    const marcado = tela.queryAll((no) => no.props.role === 'radio' && no.props.accessibilityState.selected);
    expect(marcado.map((c) => c.props.accessibilityLabel)).toEqual(['mililitros']);
  });

  it('digitar um valor atualiza as caixas, com vírgula ou ponto', async () => {
    const tela = await desenhar();

    await digitar(tela, '200');
    expect(caixas(tela).filter((_, i) => i % 2 === 1)).toEqual(['≈ 13⅓', '≈ 40', '≈ 0,8', '≈ 182 g']);

    await digitar(tela, '2,5');
    const virgula = caixas(tela);
    await digitar(tela, '2.5');
    expect(caixas(tela)).toEqual(virgula);
    expect(alertas(tela)).toHaveLength(0);
  });

  it('trocar o chip de unidade atualiza as caixas e mostra Volume na quarta', async () => {
    const tela = await desenhar();
    await escolherIngrediente(tela, 'fermento biologico', 'Fermento biológico seco');
    await digitar(tela, '10');

    await act(async () => porRotulo(tela, 'gramas').props.onClick({}));

    expect(caixas(tela)).toContain('Volume');
    expect(caixas(tela)).not.toContain('Peso');
    expect(caixas(tela).at(-1)).toBe('≈ 15 ml');
    const marcado = tela.queryAll((no) => no.props.role === 'radio' && no.props.accessibilityState.selected);
    expect(marcado.map((c) => c.props.accessibilityLabel)).toEqual(['gramas']);
  });

  it('valor vazio: quatro traços e nenhuma mensagem', async () => {
    const tela = await desenhar();

    await digitar(tela, '');

    expect(caixas(tela).filter((t) => t === '—')).toHaveLength(4);
    expect(alertas(tela)).toHaveLength(0);
  });

  it.each(['0', '-4', 'abc'])('valor inválido "%s": traços e a mensagem abaixo do campo', async (texto) => {
    const tela = await desenhar();

    await digitar(tela, texto);

    expect(caixas(tela).filter((t) => t === '—')).toHaveLength(4);
    expect(textos(alertas(tela)[0])).toEqual([MENSAGEM_DE_VALOR_INVALIDO]);
    expect(campo(tela).props['aria-invalid']).toBe(true);
  });

  it('trocar o ingrediente pela folha, buscando por apelido e sem acento, mantém o valor e troca a unidade pela usual', async () => {
    const tela = await desenhar();
    await digitar(tela, '30');
    await act(async () => porRotulo(tela, 'xícara').props.onClick({}));

    await act(async () => porRotulo(tela, 'Ingrediente: Óleo vegetal').props.onClick({}));
    expect(tela.queryAll((no) => no.props.role === 'dialog')).toHaveLength(1);
    expect(campo(tela).props.value).toBe('30');

    await act(async () => buscar(tela).props.onChangeText('MAISENA'));
    await act(async () => porRotulo(tela, 'Amido de milho').props.onClick({}));

    expect(tela.queryAll((no) => no.props.role === 'dialog')).toHaveLength(0);
    expect(textos(tela)).toContain('Amido de milho');
    expect(campo(tela).props.value).toBe('30');
    const marcado = tela.queryAll((no) => no.props.role === 'radio' && no.props.accessibilityState.selected);
    expect(marcado.map((c) => c.props.accessibilityLabel)).toEqual(['gramas']);
    await act(async () => jest.advanceTimersByTime(ATRASO_DO_ANUNCIO_MS));
    expect(regiao(tela).props.accessibilityLabel).toContain('de amido de milho');
  });

  it('a folha fecha sem trocar o ingrediente', async () => {
    const tela = await desenhar();

    await act(async () => porRotulo(tela, 'Ingrediente: Óleo vegetal').props.onClick({}));
    await act(async () => porRotulo(tela, 'Fechar').props.onClick({}));
    await act(async () => jest.advanceTimersByTimeAsync(400));

    expect(tela.queryAll((no) => no.props.role === 'dialog')).toHaveLength(0);
    expect(textos(tela)).toContain('Óleo vegetal');
  });

  it('a referência rápida lista os quatro ingredientes com o peso de 1 xícara', async () => {
    const tela = await desenhar();
    const t = textos(tela);

    expect(t).toEqual(
      expect.arrayContaining(['Referência rápida', '1 xícara (240 ml) equivale a']),
    );
    const inicio = t.indexOf('1 xícara (240 ml) equivale a');
    expect(t.slice(inicio + 1)).toEqual([
      'Farinha de trigo',
      '≈ 120 g',
      'Açúcar refinado',
      '≈ 180 g',
      'Manteiga',
      '≈ 200 g',
      'Leite',
      '≈ 240 g',
    ]);
  });

  it('as caixas são uma região viva com uma frase só', async () => {
    const tela = await desenhar();
    const grupo = regiao(tela);

    expect(grupo.props.accessibilityRole).toBe('summary');
    expect(grupo.props.accessibilityLabel).toMatch(/^cem mililitros de óleo vegetal equivalem a cerca de seis colheres de sopa e dois terços, /);
  });
});

describe('Conversor reaproveitável', () => {
  const DA_RECEITA = [
    { nome: 'leite', apelidos: [] },
    { nome: 'manteiga', apelidos: [] },
  ];

  it('aceita ingrediente, valor e unidade iniciais e uma lista própria de ingredientes', async () => {
    const tela = await desenhar(
      <Conversor
        ingredienteInicial="Leite"
        valorInicial="1"
        unidadeInicial="xícara"
        ingredientes={DA_RECEITA}
      />,
    );

    expect(campo(tela).props.value).toBe('1');
    expect(caixas(tela).at(-1)).toBe('≈ 240 g');

    await act(async () => porRotulo(tela, 'Ingrediente: Leite').props.onClick({}));
    const linhas = tela.queryAll((no) => no.props.accessibilityState?.selected !== undefined && no.props.accessibilityRole === 'button');
    expect(linhas.map((l) => l.props.accessibilityLabel)).toEqual(['Leite', 'Manteiga']);
    expect(linhas[0].props.accessibilityState.selected).toBe(true);
  });
});
