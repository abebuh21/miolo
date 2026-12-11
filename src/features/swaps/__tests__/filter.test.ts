import { categoriasDasTrocas, filtrarTrocas } from '../filter';
import type { CategoriaTroca, Troca } from '../types';

const item = (id: number, nome: string, categoria: CategoriaTroca, troca: string): Troca => ({
  id,
  slug: String(id),
  nome,
  categoria,
  icone_figma: '',
  referencia: 'para cada 100 g',
  trocas: [{ troca, dica: 'Serve para bolos.' }],
  origem: 'revisar',
});

const base = [
  item(1, 'Ovo', 'Ovos', '1 col. (sopa) de chia + 3 col. (sopa) de água'),
  item(2, 'Óleo', 'Gorduras', '125 g de manteiga derretida'),
  item(3, 'Manteiga', 'Gorduras', '80 ml de óleo vegetal'),
  item(4, 'Clara de ovo', 'Ovos', '2 col. (sopa) de aquafaba'),
];

const nomes = (busca: string, categoria?: CategoriaTroca) =>
  filtrarTrocas(base, { busca, categoria }).map((t) => t.nome);

describe('filtrarTrocas', () => {
  it('sem busca nem categoria, devolve tudo em ordem alfabética', () => {
    expect(nomes('')).toEqual(['Clara de ovo', 'Manteiga', 'Óleo', 'Ovo']);
  });

  it.each(['ovo', 'OVO', 'óvo', 'Ôvo'])('ignora acentos e maiúsculas: "%s"', (busca) => {
    expect(nomes(busca)).toEqual(['Clara de ovo', 'Ovo']);
  });

  it('ignora espaços sobrando', () => {
    expect(nomes('  clara   de  ovo ')).toEqual(['Clara de ovo']);
    expect(nomes('   ')).toHaveLength(base.length);
  });

  it('também procura no que dá para usar no lugar', () => {
    expect(nomes('chia')).toEqual(['Ovo']);
  });

  it('não procura na dica', () => {
    expect(nomes('bolos')).toEqual([]);
  });

  it('filtra por categoria', () => {
    expect(nomes('', 'Gorduras')).toEqual(['Manteiga', 'Óleo']);
  });

  it('combina busca e categoria', () => {
    expect(nomes('manteiga', 'Gorduras')).toEqual(['Manteiga', 'Óleo']);
    expect(nomes('manteiga', 'Ovos')).toEqual([]);
  });

  it('devolve lista vazia quando nada combina', () => {
    expect(nomes('abacaxi')).toEqual([]);
  });

  it('não altera a lista recebida', () => {
    nomes('');
    expect(base[0].nome).toBe('Ovo');
  });
});

describe('categoriasDasTrocas', () => {
  it('traz cada categoria uma vez, na ordem de primeira aparição', () => {
    expect(categoriasDasTrocas(base)).toEqual(['Ovos', 'Gorduras']);
    expect(categoriasDasTrocas([base[1], base[0], base[2]])).toEqual(['Gorduras', 'Ovos']);
  });
});
