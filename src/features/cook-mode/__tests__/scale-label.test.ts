import { rotuloDeEscala } from '../scale-label';

const receita = { rendimentoQtd: 8, rendimentoUnidade: 'pãezinhos' };

it.each([
  [16, 'Receita ×2 · 16 pãezinhos'],
  [8, 'Receita base · 8 pãezinhos'],
  [4, 'Receita ×0,5 · 4 pãezinhos'],
  [12, 'Receita ×1,5 · 12 pãezinhos'],
  [6, 'Receita ×0,75 · 6 pãezinhos'],
])('para %p, escreve "%s"', (quantidade, esperado) => {
  expect(rotuloDeEscala({ receita, quantidade })).toBe(esperado);
});
