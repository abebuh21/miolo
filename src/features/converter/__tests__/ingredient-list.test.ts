import { DENSIDADES } from '@/features/measures/densities';
import { buscarDensidade } from '@/features/measures/find-density';
import { ICONES_TROCA } from '@/features/swaps/icons';

import { iconeDoIngrediente, NOMES_COM_ICONE } from '../ingredient-icon';
import {
  CATEGORIAS_DE_INGREDIENTE,
  filtrarIngredientes,
  INGREDIENTES_DO_CONVERSOR,
  mesmoIngrediente,
  nomeParaExibir,
} from '../ingredient-list';

const lista = [
  { nome: 'farinha de trigo', apelidos: ['farinha'] },
  { nome: 'amido de milho', apelidos: ['maisena'] },
  { nome: 'óleo vegetal', apelidos: ['óleo'] },
];

describe('INGREDIENTES_DO_CONVERSOR', () => {
  it('traz os ingredientes da tabela de densidades que têm ícone, em ordem alfabética', () => {
    const nomes = INGREDIENTES_DO_CONVERSOR.map((i) => i.nome);
    const comIcone = DENSIDADES.filter((d) => iconeDoIngrediente(d.nome) !== null).map((d) => d.nome);

    expect(nomes.length).toBeGreaterThan(0);
    expect([...nomes].sort()).toEqual([...comIcone].sort());
    expect(nomes).toEqual([...nomes].sort((a, b) => a.localeCompare(b, 'pt-BR')));
  });

  it('deixa de fora os ingredientes sem ícone, que continuam na tabela', () => {
    const fora = DENSIDADES.filter((d) => iconeDoIngrediente(d.nome) === null).map((d) => d.nome);
    const nomes = INGREDIENTES_DO_CONVERSOR.map((i) => i.nome);

    expect(fora.length).toBeGreaterThan(0);
    for (const nome of fora) expect(nomes).not.toContain(nome);
  });

  it('não muda a tabela original', () => {
    const antes = DENSIDADES.map((d) => d.nome);
    expect(DENSIDADES.map((d) => d.nome)).toEqual(antes);
  });
});

describe('ingredientes do guia de trocas na lista', () => {
  it.each([
    ['Leitelho', 'leitelho'],
    ['Farinha com fermento', 'farinha-com-fermento'],
    ['Baunilha', 'baunilha'],
    ['Óleo de coco', 'oleo-de-coco'],
    ['Arroz branco', 'arroz-branco'],
    ['Quinoa', 'quinoa'],
    ['Leite de coco', 'leite-de-coco'],
    ['Pasta de amendoim', 'pasta-de-amendoim'],
    ['Leite em pó', 'leite-em-po'],
    ['Molho de tomate', 'molho-de-tomate'],
    ['Chocolate', 'chocolate'],
    ['Coco', 'coco'],
    ['Castanhas e nozes', 'castanhas-e-nozes'],
  ])('%s aparece com o ícone %s', (nome, slug) => {
    expect(iconeDoIngrediente(nome)).toBe(slug);
    const referencia = buscarDensidade(nome)!.nome;
    expect(INGREDIENTES_DO_CONVERSOR.map((i) => i.nome)).toContain(referencia);
  });

  it.each(['Feijão', 'Lentilha', 'Grão-de-bico', 'Margarina', 'Vinagre', 'Canela', 'Gelatina', 'Páprica', 'Queijo muçarela'])(
    '%s fica de fora: a fonte das densidades não tem a linha',
    (nome) => {
      expect(buscarDensidade(nome)).toBeNull();
    },
  );
});

describe('filtrarIngredientes', () => {
  it('sem busca, devolve todos', () => {
    expect(filtrarIngredientes(lista, '')).toHaveLength(3);
    expect(filtrarIngredientes(lista, '   ')).toHaveLength(3);
  });

  it('acha pelo nome, sem acento e sem diferenciar maiúsculas', () => {
    expect(filtrarIngredientes(lista, 'OLEO').map((i) => i.nome)).toEqual(['óleo vegetal']);
    expect(filtrarIngredientes(lista, 'Farinha de').map((i) => i.nome)).toEqual(['farinha de trigo']);
  });

  it('acha pelo apelido', () => {
    expect(filtrarIngredientes(lista, 'Maisena').map((i) => i.nome)).toEqual(['amido de milho']);
  });

  it('sem correspondência, devolve lista vazia', () => {
    expect(filtrarIngredientes(lista, 'xyz')).toEqual([]);
  });
});

describe('nomeParaExibir', () => {
  it('põe a primeira letra em maiúscula', () => {
    expect(nomeParaExibir('óleo vegetal')).toBe('Óleo vegetal');
    expect(nomeParaExibir('Leite')).toBe('Leite');
    expect(nomeParaExibir('  mel ')).toBe('Mel');
  });
});

describe('mesmoIngrediente', () => {
  it('reconhece o mesmo ingrediente por nome, apelido ou acento', () => {
    expect(mesmoIngrediente('Óleo vegetal', 'óleo vegetal')).toBe(true);
    expect(mesmoIngrediente('óleo', 'Óleo vegetal')).toBe(true);
    expect(mesmoIngrediente('oleo', 'óleo vegetal')).toBe(true);
  });

  it('distingue ingredientes diferentes, também os que não estão na tabela', () => {
    expect(mesmoIngrediente('leite', 'óleo vegetal')).toBe(false);
    expect(mesmoIngrediente('pimenta', 'cominho')).toBe(false);
    expect(mesmoIngrediente('pimenta', 'óleo vegetal')).toBe(false);
  });
});

describe('ícones dos ingredientes', () => {
  it('cada nome com ícone existe na tabela de densidades e tem o ícone do guia de trocas', () => {
    const nomes = DENSIDADES.map((d) => d.nome);
    for (const nome of NOMES_COM_ICONE) {
      expect(nomes).toContain(nome);
      const slug = iconeDoIngrediente(nome);
      expect(slug).not.toBeNull();
      expect(ICONES_TROCA[slug!]).toBeDefined();
    }
  });

  it('acha o ícone também pelo apelido, e devolve null sem ícone', () => {
    expect(iconeDoIngrediente('Óleo')).toBe('oleo');
    expect(iconeDoIngrediente('maisena')).toBe('amido-de-milho');
    expect(iconeDoIngrediente('pimenta')).toBeNull();
  });
});

describe('categorias dos ingredientes', () => {
  it('cada categoria tem pelo menos um ingrediente na lista do conversor', () => {
    for (const categoria of CATEGORIAS_DE_INGREDIENTE) {
      expect(INGREDIENTES_DO_CONVERSOR.some((i) => i.categoria === categoria)).toBe(true);
    }
  });

  it('filtra pela categoria, e a categoria se soma à busca', () => {
    const itens = [
      { nome: 'manteiga', apelidos: [], categoria: 'Gorduras' as const },
      { nome: 'azeite', apelidos: [], categoria: 'Gorduras' as const },
      { nome: 'mel', apelidos: [], categoria: 'Açúcares' as const },
      { nome: 'sal', apelidos: [] },
    ];

    expect(filtrarIngredientes(itens, '', 'Gorduras').map((i) => i.nome)).toEqual(['manteiga', 'azeite']);
    expect(filtrarIngredientes(itens, 'aze', 'Gorduras').map((i) => i.nome)).toEqual(['azeite']);
    expect(filtrarIngredientes(itens, 'mel', 'Gorduras')).toEqual([]);
    expect(filtrarIngredientes(itens, '').map((i) => i.nome)).toHaveLength(4);
  });
});
