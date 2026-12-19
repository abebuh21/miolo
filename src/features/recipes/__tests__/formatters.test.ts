import {
  descreverReceita,
  formatarRendimento,
  rotuloCategoria,
  rotuloNivel,
  rotuloOrigem,
} from '../formatters';
import type { ResumoReceita } from '../types';

const PAO: ResumoReceita = {
  id: 1,
  titulo: 'Pão de leite macio',
  categoria: 'paes',
  icone: 'pao-de-leite',
  origem: 'nativa',
  nivel: 'facil',
  tempoTotalMin: null,
  rendimentoQtd: 8,
  rendimentoUnidade: 'pães',
  videoUrl: null,
  salvaEm: null,
  excluidaEm: null,
  criadaEm: '2026-01-01T00:00:00.000Z',
  atualizadaEm: '2026-01-01T00:00:00.000Z',
};

describe('rótulos', () => {
  it('traduz os níveis', () => {
    expect(rotuloNivel('facil')).toBe('Fácil');
    expect(rotuloNivel('medio')).toBe('Médio');
    expect(rotuloNivel('dificil')).toBe('Difícil');
  });

  it('não inventa nível quando a receita não tem um', () => {
    expect(rotuloNivel(null)).toBeNull();
  });

  it('traduz as categorias', () => {
    expect(rotuloCategoria('paes')).toBe('Pães');
    expect(rotuloCategoria('tortas')).toBe('Tortas');
    expect(rotuloCategoria('bolos')).toBe('Bolos');
    expect(rotuloCategoria('doces')).toBe('Doces');
    expect(rotuloCategoria('fit')).toBe('Fit');
    expect(rotuloCategoria('primeiros-passos')).toBe('Primeiros passos');
    expect(rotuloCategoria('massas')).toBe('Massas');
    expect(rotuloCategoria('salgados')).toBe('Salgados');
    expect(rotuloCategoria('sopas')).toBe('Sopas e caldos');
    expect(rotuloCategoria('outros')).toBe('Outros');
  });

  it('diz a origem da receita', () => {
    expect(rotuloOrigem('nativa')).toBe('Do catálogo');
    expect(rotuloOrigem('usuario')).toBe('Criada por você');
  });
});

describe('formatarRendimento', () => {
  it.each([
    [1, 'pão', '1 pão'],
    [1, 'pães', '1 pão'],
    [8, 'pães', '8 pães'],
    [8, 'pão', '8 pães'],
    [1, 'forma média', '1 forma média'],
    [2, 'forma média', '2 formas médias'],
    [1, 'unidades', '1 unidade'],
    [30, 'unidades', '30 unidades'],
    [12, 'porção', '12 porções'],
  ])('%s %s vira "%s"', (quantidade, unidade, esperado) => {
    expect(formatarRendimento(quantidade, unidade)).toBe(esperado);
  });

  it('não muda o que vem depois de uma preposição', () => {
    expect(formatarRendimento(2, 'forma de bolo grande')).toBe('2 formas de bolo grande');
  });

  it('mantém palavras que não conhece', () => {
    expect(formatarRendimento(3, 'cumbucas')).toBe('3 cumbucas');
  });

  it('usa vírgula nos decimais e singular abaixo de 2', () => {
    expect(formatarRendimento(1.5, 'formas')).toBe('1,5 forma');
    expect(formatarRendimento(2.5, 'forma')).toBe('2,5 formas');
  });

  it('ignora espaços sobrando', () => {
    expect(formatarRendimento(8, '  pães  ')).toBe('8 pães');
  });
});

describe('descreverReceita', () => {
  it('monta o rótulo completo do card', () => {
    expect(descreverReceita(PAO)).toBe('Pão de leite macio, Pães, Fácil, rende 8 pães');
  });

  it('inclui a origem em Minhas Receitas', () => {
    expect(descreverReceita(PAO, true)).toBe(
      'Pão de leite macio, Pães, Fácil, rende 8 pães, Do catálogo',
    );
  });

  it('pula o nível quando não há', () => {
    expect(descreverReceita({ ...PAO, nivel: null })).toBe('Pão de leite macio, Pães, rende 8 pães');
  });
});
