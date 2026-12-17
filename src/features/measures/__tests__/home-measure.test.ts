import { formatarMedida } from '../format';
import {
  LIMITE_COLHER_DE_CHA_ML,
  LIMITE_COLHER_DE_SOPA_ML,
  medidaCaseiraDe,
  type MedidaCaseira,
} from '../home-measure';

const escrever = (medida: MedidaCaseira | null) =>
  medida && formatarMedida(medida.valor, medida.unidade, { semAproximacao: true });

describe('medidaCaseiraDe', () => {
  it('guarda os limites em um lugar só', () => {
    expect(LIMITE_COLHER_DE_CHA_ML).toBe(15);
    expect(LIMITE_COLHER_DE_SOPA_ML).toBe(60);
  });

  describe('entrada em ml, sem densidade', () => {
    it.each([
      [14.9, 'colher de chá'],
      [15, 'colher de sopa'],
      [60, 'colher de sopa'],
      [61, 'xícara'],
    ] as const)('%p ml de óleo vira %s', (quantidade, unidade) => {
      const medida = medidaCaseiraDe({ quantidade, unidade: 'ml', nome: 'Óleo vegetal' });
      expect(medida?.unidade).toBe(unidade);
    });

    it('converte o volume direto, mesmo de um ingrediente fora da tabela', () => {
      const medida = medidaCaseiraDe({ quantidade: 120, unidade: 'ml', nome: 'Caldo de abacaxi' });
      expect(escrever(medida)).toBe('½ xícara');
    });
  });

  describe('entrada em g, pela densidade', () => {
    it('600 g de farinha de trigo: 5 xícaras', () => {
      const medida = medidaCaseiraDe({ quantidade: 600, unidade: 'g', nome: 'Farinha de trigo' });
      expect(escrever(medida)).toBe('5 xícaras');
    });

    it('3 g de sal: ½ colher de chá', () => {
      const medida = medidaCaseiraDe({ quantidade: 3, unidade: 'g', nome: 'Sal' });
      expect(escrever(medida)).toBe('½ col. chá');
    });

    it('10 g de fermento biológico seco: 1 colher de sopa', () => {
      const medida = medidaCaseiraDe({
        quantidade: 10,
        unidade: 'g',
        nome: 'Fermento biológico seco',
      });
      expect(escrever(medida)).toBe('1 col. sopa');
    });

    it('reconhece o ingrediente por apelido e sem diferenciar acento', () => {
      const medida = medidaCaseiraDe({ quantidade: 240, unidade: 'g', nome: 'LEITE' });
      expect(escrever(medida)).toBe('1 xícara');
    });

    it('ingrediente sem densidade fica em gramas', () => {
      expect(medidaCaseiraDe({ quantidade: 200, unidade: 'g', nome: 'Goiabada' })).toBeNull();
    });
  });

  describe('o que fica como está', () => {
    it.each([
      ['un', 2],
      ['pitada', 1],
      ['xícara', 1],
      ['colher de sopa', 4],
      ['colher de chá', 2],
    ] as const)('%s', (unidade, quantidade) => {
      expect(medidaCaseiraDe({ quantidade, unidade, nome: 'Manteiga' })).toBeNull();
    });

    it('"a gosto"', () => {
      expect(medidaCaseiraDe({ quantidade: null, unidade: 'g', nome: 'Sal' })).toBeNull();
    });

    it('quantidade zero ou negativa', () => {
      expect(medidaCaseiraDe({ quantidade: 0, unidade: 'ml', nome: 'Leite' })).toBeNull();
      expect(medidaCaseiraDe({ quantidade: -3, unidade: 'ml', nome: 'Leite' })).toBeNull();
    });
  });

  it('a quantidade escalada muda a unidade: 6 g de sal ainda é colher de chá, 60 g já é colher de sopa', () => {
    const doze = medidaCaseiraDe({ quantidade: 6, unidade: 'g', nome: 'Sal' });
    const sessenta = medidaCaseiraDe({ quantidade: 60, unidade: 'g', nome: 'Sal' });
    expect(doze?.unidade).toBe('colher de chá');
    expect(sessenta?.unidade).toBe('colher de sopa');
  });
});
