import type { UnidadeIngrediente } from '@/features/recipes/types';

import { calcularReverso, unidadesCompativeis, type UnidadeDisponivel } from '../reverse';

const farinha = { quantidade: 600, unidade: 'g' as UnidadeIngrediente, escala: true };

const calcular = (
  disponivel: number,
  unidadeDisponivel: UnidadeDisponivel = 'g',
  extra: Partial<Parameters<typeof calcularReverso>[0]> = {},
) =>
  calcularReverso({
    ingrediente: farinha,
    disponivel,
    unidadeDisponivel,
    rendimentoBase: 8,
    rendimentoUnidade: 'pães',
    ...extra,
  });

const sucesso = (...args: Parameters<typeof calcular>) => {
  const resultado = calcular(...args);
  if (!resultado.ok) throw new Error(resultado.mensagem);
  return resultado;
};

describe('cálculo reverso (RF07, RN02)', () => {
  it('500 g numa receita de 600 g e 8 pães', () => {
    const r = sucesso(500);

    expect(r.fator).toBeCloseTo(500 / 600, 10);
    expect(r.rendimento).toBeCloseTo(6.6667, 4);
    expect(r.rendimentoInteiro).toBe(6);
    expect(r.aproveitamento).toBeCloseTo(0.9, 10);
    expect(r.aviso).toBeNull();
  });

  it('converte kg para g', () => {
    expect(sucesso(1.2, 'kg')).toMatchObject({
      fator: 2,
      rendimento: 16,
      rendimentoInteiro: 16,
      aproveitamento: 1,
    });
  });

  it('converte L para ml', () => {
    const leite = { quantidade: 300, unidade: 'ml' as const, escala: true };

    expect(sucesso(0.6, 'L', { ingrediente: leite }).rendimento).toBeCloseTo(16, 10);
    expect(sucesso(150, 'ml', { ingrediente: leite }).rendimento).toBeCloseTo(4, 10);
  });

  it('usa xícara com xícara', () => {
    const acucar = { quantidade: 2, unidade: 'xícara' as const, escala: true };

    expect(sucesso(3, 'xícara', { ingrediente: acucar }).rendimento).toBe(12);
  });

  it('aceita rendimento base fracionado', () => {
    expect(sucesso(900, 'g', { rendimentoBase: 1.5 })).toMatchObject({
      rendimento: 2.25,
      rendimentoInteiro: 2,
    });
  });

  it('não arredonda quando o rendimento é medido em peso ou volume', () => {
    expect(sucesso(500, 'g', { rendimentoUnidade: 'litros' })).toMatchObject({
      rendimentoInteiro: null,
      aproveitamento: null,
    });
  });

  it('avisa quando dá menos de 1', () => {
    expect(sucesso(50)).toMatchObject({ rendimentoInteiro: null, aviso: 'abaixoDoMinimo' });
  });

  it('avisa quando passa de 999', () => {
    expect(sucesso(100, 'kg').aviso).toBe('acimaDoMaximo');
  });

  it.each([75, 74925])('não avisa nos limites exatos (%p g)', (disponivel) => {
    expect(sucesso(disponivel).aviso).toBeNull();
  });
});

describe('entradas recusadas', () => {
  const codigo = (resultado: ReturnType<typeof calcular>) => !resultado.ok && resultado.codigo;

  it.each<[UnidadeIngrediente, UnidadeDisponivel]>([
    ['g', 'ml'],
    ['g', 'xícara'],
    ['ml', 'kg'],
    ['xícara', 'g'],
    ['colher de sopa', 'colher de chá'],
    ['un', 'g'],
  ])('ingrediente em %s não aceita %s', (unidade, informada) => {
    const ingrediente = { quantidade: 2, unidade, escala: true };

    expect(codigo(calcular(1, informada, { ingrediente }))).toBe('UNIDADE_INCOMPATIVEL');
  });

  it('explica quais unidades servem', () => {
    expect(calcular(1, 'ml')).toMatchObject({
      mensagem: 'Esse ingrediente é medido em gramas, escolha g ou kg.',
    });
  });

  it('ingrediente que não escala', () => {
    expect(codigo(calcular(1, 'g', { ingrediente: { ...farinha, escala: false } }))).toBe(
      'NAO_ESCALA',
    );
  });

  it('ingrediente "a gosto"', () => {
    expect(codigo(calcular(1, 'g', { ingrediente: { ...farinha, quantidade: null } }))).toBe(
      'SEM_QUANTIDADE',
    );
  });

  it.each([0, -1, NaN, Infinity])('disponível %p', (disponivel) => {
    expect(codigo(calcular(disponivel))).toBe('DISPONIVEL_INVALIDO');
  });

  it.each([0, -8, NaN])('rendimento base %p', (rendimentoBase) => {
    expect(codigo(calcular(500, 'g', { rendimentoBase }))).toBe('RENDIMENTO_BASE_INVALIDO');
  });
});

it.each<[UnidadeIngrediente, UnidadeDisponivel[]]>([
  ['g', ['g', 'kg']],
  ['ml', ['ml', 'L']],
  ['xícara', ['xícara']],
  ['un', ['un']],
  ['pitada', ['pitada']],
])('unidades para %s', (unidade, esperadas) => {
  expect(unidadesCompativeis(unidade)).toEqual(esperadas);
});
