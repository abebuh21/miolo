import { agruparEmLinhas, colunasDoCatalogo } from '../grid';

describe('colunasDoCatalogo', () => {
  it('usa 2 colunas no celular', () => {
    expect(colunasDoCatalogo(320, 1)).toBe(2);
    expect(colunasDoCatalogo(430, 1.3)).toBe(2);
  });

  it('usa 1 coluna no celular com fonte muito grande', () => {
    expect(colunasDoCatalogo(390, 1.5)).toBe(1);
    expect(colunasDoCatalogo(390, 2)).toBe(1);
  });

  it('usa 3 colunas em telas largas', () => {
    expect(colunasDoCatalogo(768, 1)).toBe(3);
  });
});

describe('agruparEmLinhas', () => {
  it('divide em linhas, deixando a última incompleta', () => {
    expect(agruparEmLinhas([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
  });

  it('devolve nada para uma lista vazia', () => {
    expect(agruparEmLinhas([], 2)).toEqual([]);
  });
});
