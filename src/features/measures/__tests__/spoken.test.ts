import { descreverMedida, inteiroPorExtenso } from '../spoken';

describe('inteiroPorExtenso', () => {
  it.each([
    [0, 'm', 'zero'],
    [1, 'f', 'uma'],
    [2, 'f', 'duas'],
    [6, 'm', 'seis'],
    [20, 'm', 'vinte'],
    [91, 'm', 'noventa e um'],
    [100, 'm', 'cem'],
    [120, 'm', 'cento e vinte'],
    [250, 'f', 'duzentas e cinquenta'],
    [1200, 'm', '1200'],
  ] as const)('%p (%s) → %s', (n, genero, texto) => {
    expect(inteiroPorExtenso(n, genero)).toBe(texto);
  });
});

describe('descreverMedida', () => {
  it.each([
    [1 / 3, 'xícara', 'um terço de xícara'],
    [0.5, 'xícara', 'meia xícara'],
    [0.25, 'colher de chá', 'um quarto de colher de chá'],
    [0.75, 'xícara', 'três quartos de xícara'],
    [6 + 2 / 3, 'colher de sopa', 'seis colheres de sopa e dois terços'],
    [1.5, 'xícara', 'uma xícara e meia'],
    [1, 'xícara', 'uma xícara'],
    [5, 'xícara', 'cinco xícaras'],
    [20, 'colher de chá', 'vinte colheres de chá'],
    [0.0625, 'xícara', 'um dezesseis avos de xícara'],
    [0.5, 'g', 'zero vírgula cinco grama'],
  ] as const)('%p %s → %s', (valor, unidade, texto) => {
    expect(descreverMedida(valor, unidade)).toBe(texto);
  });

  it('marca o aproximado com "cerca de"', () => {
    expect(descreverMedida(91, 'g', { aproximado: true })).toBe('cerca de noventa e um gramas');
    expect(descreverMedida(5 / 12, 'xícara')).toBe('cerca de zero vírgula quatro de xícara');
    expect(descreverMedida(14.9925, 'ml')).toBe('cerca de quinze mililitros');
  });
});
