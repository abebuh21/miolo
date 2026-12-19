import { TROCAS } from '../data';
import {
  CATEGORIAS_DAS_TROCAS,
  INGREDIENTES_DAS_TROCAS,
  unidadeUsualDaTroca,
} from '../ingredient-options';

describe('INGREDIENTES_DAS_TROCAS', () => {
  it('traz os mesmos ingredientes do guia de trocas, com o ícone e a categoria de lá', () => {
    expect(INGREDIENTES_DAS_TROCAS).toHaveLength(TROCAS.length);
    for (const item of INGREDIENTES_DAS_TROCAS) {
      const troca = TROCAS.find((t) => t.slug === item.slug);
      expect(troca?.nome).toBe(item.nome);
      expect(troca?.categoria).toBe(item.categoria);
    }
  });

  it('vem em ordem alfabética', () => {
    const nomes = INGREDIENTES_DAS_TROCAS.map((i) => i.nome);
    expect(nomes).toEqual([...nomes].sort((a, b) => a.localeCompare(b, 'pt-BR')));
  });

  it('as categorias são as do guia, e cada uma tem ingredientes', () => {
    expect(CATEGORIAS_DAS_TROCAS).toEqual(expect.arrayContaining(['Ovos', 'Laticínios', 'Gorduras']));
    for (const categoria of CATEGORIAS_DAS_TROCAS) {
      expect(INGREDIENTES_DAS_TROCAS.some((i) => i.categoria === categoria)).toBe(true);
    }
  });
});

describe('unidadeUsualDaTroca', () => {
  it('líquidos vão em ml, o ovo em un e o resto em g', () => {
    expect(unidadeUsualDaTroca('Leite')).toBe('ml');
    expect(unidadeUsualDaTroca('Azeite')).toBe('ml');
    expect(unidadeUsualDaTroca('Vinagre')).toBe('ml');
    expect(unidadeUsualDaTroca('Leite de coco')).toBe('ml');
    expect(unidadeUsualDaTroca('Arroz branco')).toBe('g');
    expect(unidadeUsualDaTroca('Ovo')).toBe('un');
    expect(unidadeUsualDaTroca('Farinha de trigo')).toBe('g');
    expect(unidadeUsualDaTroca('Manteiga')).toBe('g');
  });

  it('um nome que não está na lista fica em g', () => {
    expect(unidadeUsualDaTroca('Qualquer coisa')).toBe('g');
  });
});
