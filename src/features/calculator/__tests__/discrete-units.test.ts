import { orientarUnidade } from '../discrete-units';

it.each([
  ['Ovos', 0.6, 'Ovos: 0,6 un (≈ 30 g batido)'],
  ['Ovos', 1.5, 'Ovos: 1,5 un (≈ 75 g batido)'],
  ['Ovos', 0.75, 'Ovos: 0,75 un (≈ 38 g batido)'],
  ['OVO (para pincelar)', 0.5, 'OVO (para pincelar): 0,5 un (≈ 25 g batido)'],
  ['Gemas', 1.5, 'Gemas: 1,5 un (≈ 30 g de gema)'],
  ['Gema (para pincelar)', 0.5, 'Gema (para pincelar): 0,5 un (≈ 10 g de gema)'],
  ['Claras', 0.5, 'Claras: 0,5 un (≈ 15 g de clara)'],
  ['Clara de ovo', 1.5, 'Clara de ovo: 1,5 un (≈ 45 g de clara)'],
])('%s, %p un', (nome, quantidade, esperado) => {
  expect(orientarUnidade(nome, quantidade)).toBe(esperado);
});

it.each([
  ['Bananas maduras', 2.6, '≈ 3 un'],
  ['Laranja com casca', 0.5, '≈ 1 un'],
  ['Raspas de limão', 0.2, '≈ 1 un'],
  ['Cenoura média', 1.4, '≈ 1 un'],
  ['Ovos de codorna', 4.5, '≈ 5 un'],
])('item comum: %s, %p un = %s', (nome, quantidade, esperado) => {
  expect(orientarUnidade(nome, quantidade)).toBe(esperado);
});

it.each([
  ['Ovos', 2],
  ['Ovos', 1.999999999],
  ['Bananas', 4],
])('valor inteiro não tem orientação: %s, %p', (nome, quantidade) => {
  expect(orientarUnidade(nome, quantidade)).toBeNull();
});
