import {
  aumentarQuantidade,
  diminuirQuantidade,
  lerQuantidade,
  limitarQuantidade,
  quantidadeInicial,
} from '../desired-quantity';

it.each([
  [0, 1],
  [-5, 1],
  [5.3, 5.3],
  [1000, 999],
])('limita %p a %p', (valor, esperado) => {
  expect(limitarQuantidade(valor)).toBe(esperado);
});

it.each([
  ['16', 16],
  ['5,3', 5.3],
  ['5.3', 5.3],
  [' 999 ', 999],
  ['', null],
  ['abc', null],
  ['0', null],
  ['0,5', null],
  ['1000', null],
  ['-2', null],
])('digitar %p resulta em %p', (texto, esperado) => {
  expect(lerQuantidade(texto)).toBe(esperado);
});

it.each([
  [undefined, 8, 8],
  ['5,3', 8, 5.3],
  ['5.3', 8, 5.3],
  ['5000', 8, 999],
  ['abc', 8, 8],
  ['0', 8, 8],
  [undefined, 0.5, 0.5],
])('começa com parâmetro %p e base %p em %p', (parametro, base, esperado) => {
  expect(quantidadeInicial(parametro, base)).toBe(esperado);
});

it.each([
  [8, 9],
  [5.3, 6],
  [0.5, 1],
  [999, 999],
  [1200, 1200],
])('aumentar %p dá %p', (atual, esperado) => {
  expect(aumentarQuantidade(atual)).toBe(esperado);
});

it.each([
  [8, 7],
  [5.3, 5],
  [1.5, 1],
  [1, 1],
  [0.5, 0.5],
])('diminuir %p dá %p', (atual, esperado) => {
  expect(diminuirQuantidade(atual)).toBe(esperado);
});
