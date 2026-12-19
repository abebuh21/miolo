import { DENSIDADES } from '../densities';
import { buscarDensidade, normalizarNome } from '../find-density';
import { ML_POR_UNIDADE } from '../units';

describe('unidades', () => {
  it('fixa os volumes em ml', () => {
    expect(ML_POR_UNIDADE).toEqual({ ml: 1, xícara: 240, 'colher de sopa': 15, 'colher de chá': 5 });
  });
});

describe('tabela de densidades', () => {
  it('guarda os valores do protótipo', () => {
    const d = (nome: string) => buscarDensidade(nome)?.densidade;
    expect(d('farinha de trigo')).toBe(0.5);
    expect(d('açúcar refinado')).toBe(0.75);
    expect(d('manteiga')).toBe(0.833);
    expect(d('leite')).toBe(1);
    expect(d('óleo vegetal')).toBe(0.91);
    expect(d('fermento biológico seco')).toBe(0.667);
  });

  it('não repete nomes e nenhum valor foi conferido ainda', () => {
    const nomes = DENSIDADES.flatMap((e) => [e.nome, ...e.apelidos]).map(normalizarNome);
    expect(new Set(nomes).size).toBe(nomes.length);
    expect(DENSIDADES.every((e) => e.conferido === false && e.densidade > 0)).toBe(true);
  });
});

describe('ingredientes do catálogo', () => {
  it.each([
    ['Água para cozinhar a massa', 'água'],
    ['Óleo para fritar', 'óleo vegetal'],
    ['Iogurte natural', 'iogurte'],
    ['Farinha de trigo para a massa', 'farinha de trigo'],
    ['Açúcar para a calda', 'açúcar refinado'],
    ['Aveia em flocos finos', 'aveia'],
    ['Queijo muçarela ralado', 'queijo ralado'],
    ['Coco ralado (para enrolar)', 'coco ralado'],
    ['Amendoim torrado sem pele', 'amendoim'],
    ['Leite de coco', 'leite de coco'],
    ['Molho de tomate', 'molho de tomate'],
  ])('%s usa a densidade de %s', (nome, referencia) => {
    expect(buscarDensidade(nome)?.nome).toBe(referencia);
  });
});

describe('buscarDensidade', () => {
  it('ignora acento, caixa e espaços sobrando', () => {
    expect(buscarDensidade('  ACUCAR   Refinado ')?.nome).toBe('açúcar refinado');
    expect(buscarDensidade('Óleo')?.nome).toBe('óleo vegetal');
  });

  it('aceita apelidos', () => {
    expect(buscarDensidade('farinha')?.nome).toBe('farinha de trigo');
    expect(buscarDensidade('açúcar')?.nome).toBe('açúcar refinado');
    expect(buscarDensidade('fermento biológico')?.nome).toBe('fermento biológico seco');
  });

  it('ignora parênteses e o estado do ingrediente', () => {
    expect(buscarDensidade('açúcar (calda)')?.nome).toBe('açúcar refinado');
    expect(buscarDensidade('Manteiga gelada')?.nome).toBe('manteiga');
    expect(buscarDensidade('manteiga em temperatura ambiente')?.nome).toBe('manteiga');
    expect(buscarDensidade('leite morno')?.nome).toBe('leite');
  });

  it('não confunde ingredientes parecidos', () => {
    expect(buscarDensidade('leite condensado')?.nome).toBe('leite condensado');
    expect(buscarDensidade('creme de leite')?.nome).toBe('creme de leite');
    expect(buscarDensidade('Leite em pó')?.nome).toBe('leite em pó');
    expect(buscarDensidade('farinha de trigo integral')?.nome).toBe('farinha integral');
    expect(buscarDensidade('açúcar de confeiteiro (glacê)')?.nome).toBe('açúcar de confeiteiro');
  });

  it('reconhece os ingredientes do catálogo, também com observação entre parênteses', () => {
    const esperado: Record<string, string> = {
      Fubá: 'fubá',
      'Leite condensado': 'leite condensado',
      'Creme de leite': 'creme de leite',
      'Creme de leite (cobertura)': 'creme de leite',
      'Chocolate meio amargo (cobertura)': 'chocolate meio amargo',
      'Batata cozida e amassada': 'batata cozida e amassada',
      'Queijo gruyère ou muçarela ralado': 'queijo ralado',
    };
    for (const [nome, referencia] of Object.entries(esperado)) {
      expect(buscarDensidade(nome)?.nome).toBe(referencia);
    }
  });

  it('devolve null quando não conhece', () => {
    expect(buscarDensidade('peito de frango')).toBeNull();
    expect(buscarDensidade('')).toBeNull();
  });
});
