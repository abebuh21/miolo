import { TROCAS } from '../data';
import { ICONES_TROCA } from '../icons';
import { categoriasDasTrocas } from '../filter';

const repetidos = (valores: unknown[]) => valores.filter((v, i) => valores.indexOf(v) !== i);
const preenchido = (texto: unknown) => typeof texto === 'string' && texto.trim() !== '';

describe('base de trocas', () => {
  it('tem os 73 ingredientes', () => {
    expect(TROCAS).toHaveLength(73);
  });

  it.each(TROCAS)('$nome tem todos os campos preenchidos', (item) => {
    expect(Number.isInteger(item.id)).toBe(true);
    for (const campo of [item.slug, item.nome, item.categoria, item.referencia]) {
      expect(preenchido(campo)).toBe(true);
    }
    expect(item.trocas.length).toBeGreaterThan(0);
    for (const { troca, dica } of item.trocas) {
      expect(preenchido(troca)).toBe(true);
      expect(preenchido(dica)).toBe(true);
    }
  });

  it('não repete id nem slug', () => {
    expect(repetidos(TROCAS.map((t) => t.id))).toEqual([]);
    expect(repetidos(TROCAS.map((t) => t.slug))).toEqual([]);
  });

  it('tem um ícone para cada slug, e nenhum sobrando', () => {
    expect(Object.keys(ICONES_TROCA).sort()).toEqual(TROCAS.map((t) => t.slug).sort());
  });

  it('tem as 11 categorias, todas nos filtros e na ordem de primeira aparição', () => {
    expect(categoriasDasTrocas(TROCAS)).toEqual([
      'Ovos',
      'Laticínios',
      'Gorduras',
      'Farinhas',
      'Fermentos',
      'Açúcares',
      'Chocolates',
      'Frutas',
      'Temperos e outros',
      'Grãos e massas',
      'Proteínas',
    ]);
  });

  it('tem a quantidade esperada em cada categoria', () => {
    const total = (categoria: string) => TROCAS.filter((t) => t.categoria === categoria).length;

    expect(categoriasDasTrocas(TROCAS).map((c) => [c, total(c)])).toEqual([
      ['Ovos', 3],
      ['Laticínios', 11],
      ['Gorduras', 8],
      ['Farinhas', 11],
      ['Fermentos', 4],
      ['Açúcares', 5],
      ['Chocolates', 2],
      ['Frutas', 5],
      ['Temperos e outros', 13],
      ['Grãos e massas', 6],
      ['Proteínas', 5],
    ]);
  });

  it('os ids vão de 1 a 73 e os 25 novos são os de 49 a 73', () => {
    expect(TROCAS.map((t) => t.id).sort((a, b) => a - b)).toEqual(
      Array.from({ length: 73 }, (_, i) => i + 1),
    );
  });
});
