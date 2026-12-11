import { resumirFaltantes } from '../missing-items';

const lista = (...nomes: string[]) => nomes.map((nome, i) => ({ id: i + 1, nome }));

const sete = lista(
  'Farinha',
  'Açúcar',
  'Manteiga',
  'Ovos',
  'Fermento biológico seco',
  'Sal',
  'Leite',
);

it('segue direto quando tudo está marcado', () => {
  expect(resumirFaltantes(sete, new Set([1, 2, 3, 4, 5, 6, 7]))).toBeNull();
});

it('não avisa numa receita sem ingredientes', () => {
  expect(resumirFaltantes([], new Set())).toBeNull();
});

it('lista três nomes e "e mais N" para o resto', () => {
  expect(resumirFaltantes(sete, new Set([1, 2]))).toEqual({
    titulo: 'Faltam 5 ingredientes',
    mensagem:
      'Você separou 2 de 7. Ainda faltam manteiga, ovos, fermento biológico seco e mais 2.',
  });
});

it('usa o singular com um item', () => {
  expect(resumirFaltantes(sete, new Set([1, 2, 3, 4, 5, 7]))).toEqual({
    titulo: 'Falta 1 ingrediente',
    mensagem: 'Você separou 6 de 7. Ainda falta sal.',
  });
});

it('junta dois e três nomes com "e"', () => {
  expect(resumirFaltantes(sete, new Set([1, 2, 3, 4, 5]))?.mensagem).toBe(
    'Você separou 5 de 7. Ainda faltam sal e leite.',
  );
  expect(resumirFaltantes(sete, new Set([1, 2, 3, 4]))?.mensagem).toBe(
    'Você separou 4 de 7. Ainda faltam fermento biológico seco, sal e leite.',
  );
});

it('com exatamente quatro faltando, o quarto vira "e mais 1"', () => {
  expect(resumirFaltantes(sete, new Set([1, 2, 3]))?.mensagem).toBe(
    'Você separou 3 de 7. Ainda faltam ovos, fermento biológico seco, sal e mais 1.',
  );
});
