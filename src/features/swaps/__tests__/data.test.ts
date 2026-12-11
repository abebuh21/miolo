import { TROCAS } from '../data';
import { ICONES_TROCA } from '../icons';
import { categoriasDasTrocas } from '../filter';

const repetidos = (valores: unknown[]) => valores.filter((v, i) => valores.indexOf(v) !== i);
const preenchido = (texto: unknown) => typeof texto === 'string' && texto.trim() !== '';

describe('base de trocas', () => {
  it('tem os 48 ingredientes', () => {
    expect(TROCAS).toHaveLength(48);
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

  it('tem as 9 categorias, todas nos filtros e na ordem de primeira aparição', () => {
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
    ]);
  });
});
