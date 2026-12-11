import { escalarIngredientes, escalarQuantidade, fatorDeEscala } from '../scale';

describe('fator de escala (RN02)', () => {
  it.each([
    [8, 8, 1],
    [16, 8, 2],
    [4, 8, 0.5],
    [3, 10, 0.3],
    [3, 8, 0.375],
    [5.3, 8, 0.6625],
  ])('desejado %p de base %p: %p', (desejado, base, fator) => {
    expect(fatorDeEscala(desejado, base)).toBeCloseTo(fator, 10);
  });

  it.each([
    [8, 0],
    [8, -1],
    [0, 8],
    [-2, 8],
    [NaN, 8],
    [8, NaN],
    [Infinity, 8],
  ])('rejeita desejado %p com base %p', (desejado, base) => {
    expect(() => fatorDeEscala(desejado, base)).toThrow(RangeError);
  });
});

describe('quantidade escalada', () => {
  it.each([
    [1, 600],
    [2, 1200],
    [0.5, 300],
    [0.3, 180],
  ])('fator %p sobre 600: %p', (fator, esperado) => {
    expect(escalarQuantidade(600, fator, true)).toBeCloseTo(esperado, 10);
  });

  it('não muda o que não escala', () => {
    expect(escalarQuantidade(2, 3, false)).toBe(2);
  });

  it('mantém "a gosto"', () => {
    expect(escalarQuantidade(null, 3, true)).toBeNull();
    expect(escalarQuantidade(null, 3, false)).toBeNull();
  });

  it('escala a lista sem alterar a original', () => {
    const originais = [
      { nome: 'Farinha', quantidade: 600, escala: true },
      { nome: 'Leite para pincelar', quantidade: 2, escala: false },
      { nome: 'Sal', quantidade: null, escala: true },
    ];

    expect(escalarIngredientes(originais, 2).map((i) => i.quantidade)).toEqual([1200, 2, null]);
    expect(originais[0].quantidade).toBe(600);
  });
});
