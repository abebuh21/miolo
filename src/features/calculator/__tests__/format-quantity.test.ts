import type { UnidadeIngrediente } from '@/features/recipes/types';

import { formatarMultiplicador, formatarQuantidade } from '../format-quantity';

it.each<[number, UnidadeIngrediente, string]>([
  [600, 'g', '600 g'],
  [37.5, 'g', '38 g'],
  [10, 'g', '10 g'],
  [9.95, 'g', '10 g'],
  [9.94, 'g', '9,9 g'],
  [3.5, 'g', '3,5 g'],
  [7, 'g', '7 g'],
  [0.01, 'g', '0,1 g'],
  [999, 'g', '999 g'],
  [999.6, 'g', '1 kg'],
  [1000, 'g', '1 kg'],
  [1200, 'g', '1,2 kg'],
  [1500, 'g', '1,5 kg'],
  [300, 'ml', '300 ml'],
  [2.5, 'ml', '2,5 ml'],
  [1250, 'ml', '1,25 L'],
])('peso e volume: %p %s = %s', (quantidade, unidade, esperado) => {
  expect(formatarQuantidade(quantidade, unidade)).toBe(esperado);
});

it.each<[number, UnidadeIngrediente, string]>([
  [0.1, 'xícara', '1 pitada'],
  [0.125, 'xícara', '1/4 xícara'],
  [0.25, 'xícara', '1/4 xícara'],
  [0.5, 'xícara', '1/2 xícara'],
  [0.75, 'xícara', '3/4 xícara'],
  [1, 'xícara', '1 xícara'],
  [1.1, 'xícara', '1 xícara'],
  [1.5, 'xícara', '1 1/2 xícaras'],
  [2, 'xícara', '2 xícaras'],
  [1, 'colher de sopa', '1 colher de sopa'],
  [2, 'colher de sopa', '2 colheres de sopa'],
  [1.25, 'colher de chá', '1 1/4 colheres de chá'],
  [0.05, 'colher de chá', '1 pitada'],
])('medidas caseiras: %p %s = %s', (quantidade, unidade, esperado) => {
  expect(formatarQuantidade(quantidade, unidade)).toBe(esperado);
});

it.each([
  [0.2, '1 pitada'],
  [1, '1 pitada'],
  [1.1, '2 pitadas'],
  [3, '3 pitadas'],
])('pitada arredonda para cima: %p = %s', (quantidade, esperado) => {
  expect(formatarQuantidade(quantidade, 'pitada')).toBe(esperado);
});

it.each([
  [2, '2 un'],
  [0.75, '0,75 un'],
  [1.5, '1,5 un'],
])('unidades: %p = %s', (quantidade, esperado) => {
  expect(formatarQuantidade(quantidade, 'un')).toBe(esperado);
});

it('sem quantidade é "a gosto"', () => {
  expect(formatarQuantidade(null, 'g')).toBe('a gosto');
});

it.each([
  [1, '×1'],
  [2, '×2'],
  [0.5, '×0,5'],
  [1.5, '×1,5'],
  [0.375, '×0,38'],
])('multiplicador %p = %s', (fator, esperado) => {
  expect(formatarMultiplicador(fator)).toBe(esperado);
});
