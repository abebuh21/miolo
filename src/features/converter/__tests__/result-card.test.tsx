import { act } from 'react';
import { createRoot, type TestInstance } from 'test-renderer';

import { ApproxNote } from '../approx-note';
import { calcularVista, type VistaDoConversor } from '../calculate';
import { ATRASO_DO_ANUNCIO_MS, ResultCard } from '../result-card';

const OLEO = calcularVista({ texto: '100', unidade: 'ml', ingrediente: 'Óleo vegetal' });

async function desenhar(vista: VistaDoConversor) {
  const raiz = createRoot();
  await act(async () => raiz.render(<ResultCard vista={vista} />));
  return raiz;
}

const textos = (no: TestInstance) =>
  no.queryAll((n) => n.type === 'Text').map((n) => n.children.join(''));
const regiao = (tela: TestInstance) =>
  tela.queryAll((no) => no.props.accessibilityLiveRegion === 'polite')[0];

beforeEach(() => jest.useFakeTimers());
afterEach(() => jest.useRealTimers());

describe('ResultCard', () => {
  it('mostra o título e as quatro caixas, com o rótulo de cada uma', async () => {
    const { container } = await desenhar(OLEO);

    expect(textos(container)).toEqual([
      'EQUIVALE A',
      'Colher de sopa',
      '≈ 6⅔',
      'Colher de chá',
      '≈ 20',
      'Xícara',
      '≈ 0,4',
      'Peso',
      '≈ 91 g',
    ]);
  });

  it('as caixas são uma região viva com uma frase só, sem ler caixa por caixa', async () => {
    const { container } = await desenhar(OLEO);
    const grupo = regiao(container);

    expect(grupo.props.accessible).toBe(true);
    expect(grupo.props.accessibilityLabel).toBe(OLEO.falado);
    expect(grupo.props.accessibilityLabel).toMatch(/^cem mililitros de óleo vegetal equivalem a /);
  });

  it('só anuncia o resultado novo depois de um tempo sem digitar', async () => {
    const raiz = await desenhar(OLEO);
    const outro = calcularVista({ texto: '1', unidade: 'xícara', ingrediente: 'Leite' });

    await act(async () => raiz.render(<ResultCard vista={outro} />));
    expect(textos(raiz.container)).toContain('≈ 240 g');
    expect(regiao(raiz.container).props.accessibilityLabel).toBe(OLEO.falado);

    await act(async () => jest.advanceTimersByTime(ATRASO_DO_ANUNCIO_MS - 1));
    expect(regiao(raiz.container).props.accessibilityLabel).toBe(OLEO.falado);

    await act(async () => jest.advanceTimersByTime(1));
    expect(regiao(raiz.container).props.accessibilityLabel).toBe(outro.falado);
  });

  it('várias mudanças seguidas viram um anúncio só, o último', async () => {
    const raiz = await desenhar(OLEO);
    const vistas = ['2', '25', '250'].map((texto) =>
      calcularVista({ texto, unidade: 'ml', ingrediente: 'Óleo vegetal' }),
    );

    for (const vista of vistas) {
      await act(async () => raiz.render(<ResultCard vista={vista} />));
      await act(async () => jest.advanceTimersByTime(ATRASO_DO_ANUNCIO_MS / 2));
    }
    expect(regiao(raiz.container).props.accessibilityLabel).toBe(OLEO.falado);

    await act(async () => jest.advanceTimersByTime(ATRASO_DO_ANUNCIO_MS));
    expect(regiao(raiz.container).props.accessibilityLabel).toBe(vistas[2].falado);
  });

  it('campo vazio: traços nas quatro caixas', async () => {
    const vazio = calcularVista({ texto: '', unidade: 'ml', ingrediente: 'Óleo vegetal' });
    const { container } = await desenhar(vazio);

    expect(textos(container).filter((t) => t === '—')).toHaveLength(4);
  });

  it('entrada em gramas chama a quarta caixa de Volume', async () => {
    const volume = calcularVista({ texto: '10', unidade: 'g', ingrediente: 'Fermento biológico seco' });
    const { container } = await desenhar(volume);

    expect(textos(container)).toContain('Volume');
    expect(textos(container)).not.toContain('Peso');
  });

  it('ingrediente sem densidade: traços e o aviso dentro da região viva', async () => {
    const sem = calcularVista({ texto: '50', unidade: 'g', ingrediente: 'Pimenta' });
    const { container } = await desenhar(sem);

    expect(textos(regiao(container))).toContain('Não sei o peso de pimenta. Use ml, xícara ou colher.');
    expect(regiao(container).props.accessibilityLabel).toBe(sem.aviso);
  });
});

describe('ApproxNote', () => {
  it('traz o texto do protótipo', async () => {
    const raiz = createRoot();
    await act(async () => raiz.render(<ApproxNote />));

    expect(textos(raiz.container)).toEqual([
      'Valores aproximados: o peso depende do ingrediente e de como ele é medido.',
    ]);
  });
});
