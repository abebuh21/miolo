import { alternar, contarProgresso, limpar } from '../checklist';

const ingredientes = [{ id: 1 }, { id: 2 }, { id: 3 }];

describe('alternar', () => {
  it('marca um ingrediente', () => {
    expect([...alternar(limpar(), 1)]).toEqual([1]);
  });

  it('desmarca um ingrediente já marcado', () => {
    expect([...alternar(new Set([1, 2]), 1)]).toEqual([2]);
  });

  it('volta ao que era depois de alternar duas vezes', () => {
    expect(alternar(alternar(new Set([2]), 1), 1)).toEqual(new Set([2]));
  });

  it('não altera o conjunto recebido', () => {
    const marcados = new Set([2]);
    alternar(marcados, 1);
    alternar(marcados, 2);
    expect([...marcados]).toEqual([2]);
  });
});

describe('contarProgresso', () => {
  it.each([
    ['nada marcado', [], 0, false],
    ['parte marcada', [1, 3], 2, false],
    ['tudo marcado', [1, 2, 3], 3, true],
  ])('com %s', (_, ids, feitos, completo) => {
    expect(contarProgresso(new Set(ids), ingredientes)).toEqual({ feitos, total: 3, completo });
  });

  it('ignora ids que não estão mais na receita', () => {
    expect(contarProgresso(new Set([1, 99]), ingredientes)).toEqual({
      feitos: 1,
      total: 3,
      completo: false,
    });
  });

  it('não considera completa uma lista vazia', () => {
    expect(contarProgresso(new Set([1]), [])).toEqual({ feitos: 0, total: 0, completo: false });
  });
});

describe('limpar', () => {
  it('devolve um conjunto vazio', () => {
    expect(limpar().size).toBe(0);
  });
});
