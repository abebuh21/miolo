import { CATALOGO, paraNovaReceita } from '@/db/seed-catalogo';
import { ICONES_RECEITA } from '@/features/recipes/icons';
import { CATEGORIAS, NIVEIS, UNIDADES_INGREDIENTE } from '@/features/recipes/types';
import { validarReceita } from '@/features/recipes/validation';

const { existsSync } = jest.requireActual<{ existsSync: (caminho: string) => boolean }>('fs');

const porSlug = CATALOGO.map((item) => [item.slug, item] as const);
const umAte = (n: number) => Array.from({ length: n }, (_, i) => i + 1);

describe('catálogo', () => {
  it('tem 132 receitas', () => {
    expect(CATALOGO).toHaveLength(132);
  });

  it('tem a quantidade esperada em cada categoria', () => {
    const total = (categoria: string) => CATALOGO.filter((i) => i.categoria === categoria).length;

    expect(CATEGORIAS.map((c) => [c, total(c)])).toEqual([
      ['paes', 17],
      ['tortas', 10],
      ['bolos', 16],
      ['doces', 21],
      ['fit', 14],
      ['primeiros-passos', 14],
      ['massas', 12],
      ['salgados', 13],
      ['sopas', 10],
      ['outros', 5],
    ]);
  });

  it('não repete slug', () => {
    expect(new Set(CATALOGO.map((i) => i.slug)).size).toBe(CATALOGO.length);
  });

  it.each(porSlug)('%s: tem ilustração gerada e SVG de origem', (_, item) => {
    expect(Object.keys(ICONES_RECEITA)).toContain(item.icone);
    expect(existsSync(`assets/icons/receitas/${item.icone}.svg`)).toBe(true);
  });

  it.each(porSlug)('%s: usa só valores previstos no PRD', (_, item) => {
    expect(item.origem).toBe('nativa');
    expect(CATEGORIAS).toContain(item.categoria);
    expect(NIVEIS).toContain(item.nivel);
    expect(item.rendimento_qtd).toBeGreaterThan(0);
    for (const ingrediente of item.ingredientes) {
      expect(UNIDADES_INGREDIENTE).toContain(ingrediente.unidade);
    }
  });

  it.each(porSlug)('%s: tem ingredientes e passos em ordem (RN07)', (_, item) => {
    expect(item.ingredientes.length).toBeGreaterThan(0);
    expect(item.passos.length).toBeGreaterThan(0);
    expect(item.ingredientes.map((i) => i.posicao)).toEqual(umAte(item.ingredientes.length));
    expect(item.passos.map((p) => p.posicao)).toEqual(umAte(item.passos.length));
  });

  it.each(porSlug)('%s: durações são segundos inteiros ou nulas', (_, item) => {
    for (const { duracao_seg } of item.passos) {
      if (duracao_seg !== null) {
        expect(Number.isInteger(duracao_seg) && duracao_seg > 0).toBe(true);
      }
    }
  });

  it.each(porSlug)('%s: passa na validação do app (RN01)', (_, item) => {
    expect(validarReceita(paraNovaReceita(item))).toEqual([]);
  });
});
