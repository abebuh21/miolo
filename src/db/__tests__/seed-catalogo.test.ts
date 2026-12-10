import {
  CATALOGO,
  deveCarregarCatalogo,
  planejarCatalogo,
  validarCatalogo,
} from '../seed-catalogo';

const [primeira, segunda] = CATALOGO;

describe('versão do catálogo', () => {
  it.each([
    [null, 1, true],
    ['1', 1, false],
    ['1', 2, true],
    ['2', 1, true],
  ])('gravada %p, atual %i: carrega = %p', (gravada, atual, esperado) => {
    expect(deveCarregarCatalogo(gravada, atual)).toBe(esperado);
  });
});

describe('plano de carga', () => {
  it('insere tudo num banco sem nativas', () => {
    expect(planejarCatalogo([], [primeira, segunda])).toEqual({
      inserir: [primeira, segunda],
      atualizar: [],
      remover: [],
    });
  });

  it('atualiza pelo slug, mantendo o id, e insere o que é novo', () => {
    const nativas = [{ id: 7, slug: primeira.slug, titulo: 'Nome antigo' }];

    expect(planejarCatalogo(nativas, [primeira, segunda])).toEqual({
      inserir: [segunda],
      atualizar: [{ id: 7, item: primeira }],
      remover: [],
    });
  });

  it('remove a nativa que saiu do catálogo', () => {
    const nativas = [
      { id: 1, slug: primeira.slug, titulo: primeira.titulo },
      { id: 2, slug: 'receita-retirada', titulo: 'Receita retirada' },
    ];

    expect(planejarCatalogo(nativas, [primeira]).remover).toEqual([2]);
  });

  it('adota pelo título a nativa sem slug e remove as que não reconhece', () => {
    const nativas = [
      { id: 1, slug: null, titulo: primeira.titulo },
      { id: 2, slug: null, titulo: primeira.titulo },
      { id: 3, slug: null, titulo: 'Outra coisa' },
    ];

    expect(planejarCatalogo(nativas, [primeira])).toEqual({
      inserir: [],
      atualizar: [{ id: 1, item: primeira }],
      remover: [2, 3],
    });
  });
});

describe('validação antes de gravar', () => {
  it('aceita o catálogo atual', () => {
    expect(() => validarCatalogo(CATALOGO)).not.toThrow();
  });

  it('recusa um item inválido citando o slug', () => {
    expect(() => validarCatalogo([primeira, { ...segunda, ingredientes: [] }])).toThrow(
      segunda.slug,
    );
  });
});
