import { converter, type ResultadoDaConversao } from '../convert';

function ok(r: ResultadoDaConversao) {
  if (r.tipo !== 'convertido') throw new Error(`esperava convertido, veio ${r.tipo}`);
  return r;
}

describe('converter: entrada em volume', () => {
  it('100 ml de óleo vegetal', () => {
    const r = ok(converter({ valor: 100, unidade: 'ml', ingrediente: 'óleo vegetal' }));
    expect(r.colherDeSopa).toBeCloseTo(6.6667, 4);
    expect(r.colherDeCha).toBeCloseTo(20, 10);
    expect(r.xicara).toBeCloseTo(0.41667, 4);
    expect(r.quarta).toEqual({ tipo: 'peso', unidade: 'g', valor: expect.closeTo(91, 5) });
  });

  it('1 xícara de farinha de trigo pesa 120 g', () => {
    const r = ok(converter({ valor: 1, unidade: 'xícara', ingrediente: 'Farinha de trigo' }));
    expect(r.quarta).toEqual({ tipo: 'peso', unidade: 'g', valor: 120 });
    expect(r.colherDeSopa).toBe(16);
    expect(r.colherDeCha).toBe(48);
  });

  it('sem densidade devolve só o volume, com o peso indisponível', () => {
    const r = ok(converter({ valor: 2, unidade: 'colher de sopa', ingrediente: 'peito de frango' }));
    expect(r.quarta).toBeNull();
    expect(r.usouDensidade).toBe(false);
    expect(r.xicara).toBeCloseTo(0.125, 10);
  });
});

describe('converter: entrada em peso', () => {
  it('10 g de fermento biológico seco', () => {
    const r = ok(converter({ valor: 10, unidade: 'g', ingrediente: 'fermento biológico seco' }));
    expect(r.colherDeSopa).toBeCloseTo(1, 2);
    expect(r.colherDeCha).toBeCloseTo(3, 2);
    expect(r.xicara).toBeCloseTo(1 / 16, 3);
    expect(r.quarta).toEqual({ tipo: 'volume', unidade: 'ml', valor: expect.closeTo(15, 1) });
    expect(r.usouDensidade).toBe(true);
  });

  it('600 g de farinha de trigo dão 5 xícaras', () => {
    const r = ok(converter({ valor: 600, unidade: 'g', ingrediente: 'farinha de trigo' }));
    expect(r.xicara).toBeCloseTo(5, 10);
  });

  it('sem densidade não dá para converter', () => {
    expect(converter({ valor: 50, unidade: 'g', ingrediente: 'peito de frango' })).toEqual({
      tipo: 'sem-densidade',
    });
  });
});

describe('converter: casos fora da regra', () => {
  it.each([0, -1, NaN, Infinity])('valor inválido: %p', (valor) => {
    expect(converter({ valor, unidade: 'g', ingrediente: 'farinha' })).toEqual({ tipo: 'valor-invalido' });
  });

  it('vazio (não número) é inválido', () => {
    expect(
      converter({ valor: '' as unknown as number, unidade: 'g', ingrediente: 'farinha' }),
    ).toEqual({ tipo: 'valor-invalido' });
  });

  it('ingredientes contáveis e pitada ficam fora da conversão', () => {
    expect(converter({ valor: 2, unidade: 'un', ingrediente: 'ovos' })).toEqual({
      tipo: 'fora-da-conversao',
      motivo: 'contavel',
    });
    expect(converter({ valor: 1, unidade: 'pitada', ingrediente: 'sal' })).toEqual({
      tipo: 'fora-da-conversao',
      motivo: 'pitada',
    });
  });

  it('a validação do valor vem antes da unidade', () => {
    expect(converter({ valor: 0, unidade: 'un', ingrediente: 'ovos' })).toEqual({ tipo: 'valor-invalido' });
  });
});
