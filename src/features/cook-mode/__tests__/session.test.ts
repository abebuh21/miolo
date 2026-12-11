import { avancar, iniciar, progresso, voltar } from '../session';

it('começa no primeiro passo', () => {
  expect(iniciar(6)).toEqual({ indice: 0, total: 6 });
});

it('avança até o fim e conclui sem estourar o índice', () => {
  let estado = iniciar(3);
  const resultados: boolean[] = [];
  for (let i = 0; i < 3; i++) {
    const proximo = avancar(estado);
    estado = proximo.estado;
    resultados.push(proximo.concluido);
  }
  expect(resultados).toEqual([false, false, true]);
  expect(estado.indice).toBe(2);
  expect(avancar(estado)).toEqual({ estado, concluido: true });
});

it('não volta abaixo do primeiro passo', () => {
  const estado = iniciar(4);
  expect(voltar(estado).indice).toBe(0);
  expect(voltar(avancar(estado).estado).indice).toBe(0);
});

it('receita com um passo é primeiro e último, e concluir termina', () => {
  const estado = iniciar(1);
  expect(progresso(estado)).toEqual({ atual: 1, total: 1, ehPrimeiro: true, ehUltimo: true });
  expect(avancar(estado).concluido).toBe(true);
});

it('descreve o progresso em cada posição', () => {
  let estado = iniciar(3);
  expect(progresso(estado)).toEqual({ atual: 1, total: 3, ehPrimeiro: true, ehUltimo: false });
  estado = avancar(estado).estado;
  expect(progresso(estado)).toEqual({ atual: 2, total: 3, ehPrimeiro: false, ehUltimo: false });
  estado = avancar(estado).estado;
  expect(progresso(estado)).toEqual({ atual: 3, total: 3, ehPrimeiro: false, ehUltimo: true });
});
