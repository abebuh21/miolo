import type { Ingrediente } from '@/features/recipes/types';

import { ingredientesDaGaveta } from '../drawer-ingredients';

const ingrediente = (
  id: number,
  nome: string,
  quantidade: number | null,
  unidade: Ingrediente['unidade'],
  escala = true,
): Ingrediente => ({ id, posicao: id, nome, quantidade, unidade, escala, substituto: null });

const RECEITA = [
  ingrediente(1, 'Fermento biológico seco', 5, 'g'),
  ingrediente(2, 'Farinha de trigo', 500, 'g'),
  ingrediente(3, 'Leite', 250, 'ml'),
  ingrediente(4, 'Ovo', 2, 'un'),
  ingrediente(5, 'Sal', 1, 'pitada'),
  ingrediente(6, 'Manteiga', null, 'g'),
  ingrediente(7, 'Recheio de goiabada', 200, 'g'),
  ingrediente(8, 'Açúcar', 2, 'colher de sopa'),
  ingrediente(9, 'Água', 1, 'xícara'),
];

const nomes = (lista: { nome: string }[]) => lista.map((i) => i.nome);

describe('ingredientesDaGaveta', () => {
  it('só entram os que têm densidade conhecida, na ordem da receita', () => {
    expect(nomes(ingredientesDaGaveta(RECEITA, 1))).toEqual([
      'Fermento biológico seco',
      'Farinha de trigo',
      'Leite',
      'Açúcar',
      'Água',
    ]);
  });

  it('ficam de fora "un", "pitada", "a gosto" e o que não tem densidade', () => {
    const fora = nomes(ingredientesDaGaveta(RECEITA, 1));

    expect(fora).not.toContain('Ovo');
    expect(fora).not.toContain('Sal');
    expect(fora).not.toContain('Manteiga');
    expect(fora).not.toContain('Recheio de goiabada');
  });

  it('em g ou ml, o campo vem com a quantidade da receita na escala do preparo', () => {
    const [fermento, farinha, leite] = ingredientesDaGaveta(RECEITA, 2);

    expect(fermento).toMatchObject({ valor: '10', unidade: 'g' });
    expect(farinha).toMatchObject({ valor: '1000', unidade: 'g' });
    expect(leite).toMatchObject({ valor: '500', unidade: 'ml' });
  });

  it('na escala base, a quantidade vem como está', () => {
    expect(ingredientesDaGaveta(RECEITA, 1)[0]).toMatchObject({ valor: '5', unidade: 'g' });
  });

  it('escala fracionada vira vírgula decimal, com no máximo duas casas', () => {
    const [fermento] = ingredientesDaGaveta(RECEITA, 0.5);
    const [terco] = ingredientesDaGaveta([ingrediente(1, 'Mel', 100, 'g')], 1 / 3);

    expect(fermento.valor).toBe('2,5');
    expect(terco.valor).toBe('33,33');
  });

  it('ingrediente que não escala mantém a quantidade', () => {
    const [sal] = ingredientesDaGaveta([ingrediente(1, 'Sal', 10, 'g', false)], 4);

    expect(sal.valor).toBe('10');
  });

  it('em colher ou xícara, o campo também vem com a quantidade da receita, na unidade dela', () => {
    const lista = ingredientesDaGaveta(RECEITA, 2);

    expect(lista.find((i) => i.nome === 'Açúcar')).toMatchObject({
      valor: '4',
      unidade: 'colher de sopa',
    });
    expect(lista.find((i) => i.nome === 'Água')).toMatchObject({ valor: '2', unidade: 'xícara' });
  });

  it('colher e xícara fracionadas viram vírgula decimal', () => {
    const [chá] = ingredientesDaGaveta([ingrediente(1, 'Sal', 0.5, 'colher de chá')], 3);

    expect(chá).toMatchObject({ valor: '1,5', unidade: 'colher de chá' });
  });

  it('receita sem nenhum ingrediente elegível dá lista vazia', () => {
    expect(ingredientesDaGaveta([ingrediente(1, 'Ovo', 2, 'un')], 1)).toEqual([]);
    expect(ingredientesDaGaveta([], 1)).toEqual([]);
  });
});
