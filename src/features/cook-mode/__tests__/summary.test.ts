import { frasePronta, montarResumo } from '../summary';

const passos = Array.from({ length: 6 }, (_, i) => ({ id: i }));
const receita = { rendimentoUnidade: 'pãezinhos', tempoTotalMin: 120, passos };

it('resume a escala ×1', () => {
  expect(montarResumo({ receita, quantidade: 8 })).toEqual({
    rendimentoValor: '8',
    rendimentoUnidade: 'pãezinhos',
    passosConcluidos: '6 de 6',
    tempoTotal: '2 horas',
  });
});

it('resume a escala ×2', () => {
  const resumo = montarResumo({ receita, quantidade: 16 });
  expect(resumo.rendimentoValor).toBe('16');
  expect(resumo.rendimentoUnidade).toBe('pãezinhos');
});

it('resume uma escala fracionada', () => {
  const resumo = montarResumo({ receita: { ...receita, rendimentoUnidade: 'pães' }, quantidade: 6 });
  expect(resumo.rendimentoValor).toBe('6');
  const fracionada = montarResumo({ receita, quantidade: 5.5 });
  expect(fracionada.rendimentoValor).toBe('5,5');
});

it('sem tempo cadastrado, não há tempo total', () => {
  expect(montarResumo({ receita: { ...receita, tempoTotalMin: null }, quantidade: 8 }).tempoTotal).toBeNull();
});

it('usa o singular com uma unidade', () => {
  const resumo = montarResumo({ receita: { ...receita, rendimentoUnidade: 'pães' }, quantidade: 1 });
  expect(resumo.rendimentoUnidade).toBe('pão');
});

it('escreve a frase de receita pronta', () => {
  expect(frasePronta('Pão de leite macio')).toBe('Seu pão de leite macio saiu do forno. Bom apetite!');
  expect(frasePronta('PF caprichado')).toBe('Seu PF caprichado saiu do forno. Bom apetite!');
});

it.each([
  [20, 'menos de 1 min'],
  [12 * 60, '12 min'],
  [75 * 60, '1 h 15 min'],
  [2 * 3600, '2 horas'],
])('mostra quanto o preparo levou: %p s vira "%s"', (duracaoSeg, esperado) => {
  expect(montarResumo({ receita, quantidade: 8, duracaoSeg }).tempoTotal).toBe(esperado);
});

it('sem duração medida, usa o tempo cadastrado', () => {
  expect(montarResumo({ receita, quantidade: 8, duracaoSeg: null }).tempoTotal).toBe('2 horas');
});
