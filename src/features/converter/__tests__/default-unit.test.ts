import { INGREDIENTES_DO_CONVERSOR } from '../ingredient-list';
import { unidadeUsualDoIngrediente } from '../default-unit';

describe('unidadeUsualDoIngrediente', () => {
  it.each([
    'Leite',
    'Óleo vegetal',
    'Azeite',
    'Mel',
    'água',
    'Leitelho',
    'Leite de coco',
    'Baunilha',
    'Melado',
  ])('%s é medido em ml', (nome) => {
    expect(unidadeUsualDoIngrediente(nome)).toBe('ml');
  });

  it.each(['Farinha de trigo', 'Manteiga', 'Sal', 'Açúcar refinado', 'Cacau em pó', 'Banha', 'Quinoa', 'Arroz branco', 'Óleo de coco'])(
    '%s é medido em g',
    (nome) => {
      expect(unidadeUsualDoIngrediente(nome)).toBe('g');
    },
  );

  it('responde para todos os ingredientes da lista', () => {
    for (const { nome } of INGREDIENTES_DO_CONVERSOR) {
      expect(['ml', 'g']).toContain(unidadeUsualDoIngrediente(nome));
    }
  });
});
