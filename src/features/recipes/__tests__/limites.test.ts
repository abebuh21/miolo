/**
 * @jest-environment node
 */
import {
  adicionarIngrediente,
  adicionarPasso,
  formVazio,
  validarFormulario,
  type FormReceita,
} from '../form-state';
import {
  LIMITE_INGREDIENTES,
  LIMITE_INSTRUCAO_PASSO,
  LIMITE_LINK_VIDEO,
  LIMITE_NOME_INGREDIENTE,
  LIMITE_PASSOS,
  LIMITE_SUBSTITUTO,
  LIMITE_TITULO,
  LIMITE_TITULO_PASSO,
  LIMITE_UNIDADE_RENDIMENTO,
  maximoDoCampo,
  motivosParaNaoSubir,
  receitaCabeNaNuvem,
} from '../limites';
import type { NovaReceita, NovoIngrediente, NovoPasso } from '../types';
import { validarReceita } from '../validation';

const texto = (tamanho: number) => 'a'.repeat(tamanho);
const INGREDIENTE: NovoIngrediente = { nome: 'Farinha', quantidade: 1, unidade: 'g' };
const PASSO: NovoPasso = { titulo: 'Misture', instrucao: 'Bem.' };

const receita = (mudanca: Partial<NovaReceita> = {}): NovaReceita => ({
  titulo: 'Pão',
  categoria: 'paes',
  rendimentoQtd: 1,
  rendimentoUnidade: 'pão',
  ingredientes: [INGREDIENTE],
  passos: [PASSO],
  ...mudanca,
});

const CAMPOS: [string, number, (valor: string) => Partial<NovaReceita>][] = [
  ['titulo', LIMITE_TITULO, (titulo) => ({ titulo })],
  ['rendimentoUnidade', LIMITE_UNIDADE_RENDIMENTO, (v) => ({ rendimentoUnidade: v })],
  ['videoUrl', LIMITE_LINK_VIDEO, (videoUrl) => ({ videoUrl })],
  [
    'ingredientes.0.nome',
    LIMITE_NOME_INGREDIENTE,
    (nome) => ({ ingredientes: [{ ...INGREDIENTE, nome }] }),
  ],
  [
    'ingredientes.0.substituto',
    LIMITE_SUBSTITUTO,
    (substituto) => ({ ingredientes: [{ ...INGREDIENTE, substituto }] }),
  ],
  ['passos.0.titulo', LIMITE_TITULO_PASSO, (titulo) => ({ passos: [{ ...PASSO, titulo }] })],
  [
    'passos.0.instrucao',
    LIMITE_INSTRUCAO_PASSO,
    (instrucao) => ({ passos: [{ ...PASSO, instrucao }] }),
  ],
];

describe.each(CAMPOS)('%s', (campo, limite, mudar) => {
  it(`aceita ${limite} caracteres, sem contar os espaços das pontas`, () => {
    const noLimite = receita(mudar(`  ${texto(limite)}  `));

    expect(validarReceita(noLimite)).toEqual([]);
    expect(receitaCabeNaNuvem(noLimite)).toBe(true);
  });

  it(`recusa ${limite + 1}`, () => {
    const acima = receita(mudar(texto(limite + 1)));

    expect(validarReceita(acima)).toEqual([
      { campo, mensagem: expect.stringContaining(`passa de ${limite} caracteres`) },
    ]);
    expect(receitaCabeNaNuvem(acima)).toBe(false);
  });
});

describe.each([
  ['ingredientes', LIMITE_INGREDIENTES, INGREDIENTE],
  ['passos', LIMITE_PASSOS, PASSO],
])('lista de %s', (campo, limite, item) => {
  const com = (total: number) => receita({ [campo]: Array(total).fill(item) });

  it(`aceita ${limite}`, () => {
    expect(validarReceita(com(limite))).toEqual([]);
  });

  it(`recusa ${limite + 1}`, () => {
    expect(validarReceita(com(limite + 1))).toEqual([
      { campo, mensagem: expect.stringContaining(`o máximo é ${limite}`) },
    ]);
    expect(receitaCabeNaNuvem(com(limite + 1))).toBe(false);
  });
});

it('uma receita antiga grande é apontada campo a campo, sem ser alterada', () => {
  const antiga = receita({
    titulo: texto(300),
    passos: [{ titulo: '', instrucao: texto(5000) }],
  });
  const copia = structuredClone(antiga);

  expect(motivosParaNaoSubir(antiga).map((e) => e.campo)).toEqual(['titulo', 'passos.0.instrucao']);
  expect(antiga).toEqual(copia);
});

describe('formulário', () => {
  const cheio = (adicionar: (form: FormReceita) => FormReceita, vezes: number) => {
    let form = formVazio();
    for (let i = 0; i < vezes; i++) form = adicionar(form);
    return form;
  };

  it('não passa de 100 ingredientes nem de 100 passos', () => {
    expect(cheio(adicionarIngrediente, 150).ingredientes).toHaveLength(LIMITE_INGREDIENTES);
    expect(cheio(adicionarPasso, 150).passos).toHaveLength(LIMITE_PASSOS);
  });

  it('mostra o erro na lista de uma receita antiga com itens demais', () => {
    const base = formVazio();
    const form = { ...base, passos: Array(LIMITE_PASSOS + 1).fill(base.passos[0]) };

    expect(validarFormulario(form).erros.passos).toContain('o máximo é 100');
  });

  it('o limite do campo nunca corta um texto que já passa dele', () => {
    expect(maximoDoCampo(120, 'curto')).toBe(120);
    expect(maximoDoCampo(120, texto(300))).toBe(300);
  });
});
