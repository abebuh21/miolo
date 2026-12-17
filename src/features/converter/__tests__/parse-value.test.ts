import { lerValorDigitado } from '../parse-value';

describe('lerValorDigitado', () => {
  it.each([
    ['100', 100],
    ['2,5', 2.5],
    ['2.5', 2.5],
    [',5', 0.5],
    ['5,', 5],
    ['  12  ', 12],
  ])('lê "%s" como %p', (texto, valor) => {
    expect(lerValorDigitado(texto)).toEqual({ tipo: 'valor', valor });
  });

  it.each(['', '   '])('trata "%s" como vazio', (texto) => {
    expect(lerValorDigitado(texto)).toEqual({ tipo: 'vazio' });
  });

  it.each(['0', '0,0', '0.00', '-5', '-0,5', 'abc', '1,2,3', '1.2.3', '1e5', ',', '.', '5 g'])(
    'recusa "%s"',
    (texto) => {
      expect(lerValorDigitado(texto)).toEqual({ tipo: 'invalido' });
    },
  );
});
