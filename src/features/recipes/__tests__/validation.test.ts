import { CATEGORIAS, UNIDADES_INGREDIENTE, type NovaReceita } from '../types';
import { validarReceita } from '../validation';

const valida: NovaReceita = {
  titulo: 'Pão de leite',
  categoria: 'paes',
  rendimentoQtd: 8,
  rendimentoUnidade: 'pães',
  ingredientes: [{ nome: 'Farinha', quantidade: 500, unidade: 'g' }],
  passos: [{ titulo: 'Sove', instrucao: 'Sove bem.', duracaoSeg: 600 }],
};

const camposComErro = (mudancas: Partial<Record<keyof NovaReceita, unknown>>) =>
  validarReceita({ ...valida, ...mudancas } as NovaReceita).map((e) => e.campo);

const ingrediente = (mudancas: object) => ({
  ingredientes: [{ ...valida.ingredientes[0], ...mudancas }],
});

const passo = (mudancas: object) => ({ passos: [{ ...valida.passos[0], ...mudancas }] });

describe('validarReceita', () => {
  it('aceita uma receita completa', () => {
    expect(validarReceita(valida)).toEqual([]);
  });

  it('aceita os campos opcionais vazios', () => {
    expect(
      camposComErro({ nivel: null, tempoTotalMin: null, videoUrl: null }),
    ).toEqual([]);
  });

  it('não recusa um link de vídeo ruim: só o formulário confere, para a nuvem não perder a receita', () => {
    expect(camposComErro({ videoUrl: 'javascript:alert(1)' })).toEqual([]);
    expect(camposComErro({ videoUrl: 'youtube.com/watch?v=abc' })).toEqual([]);
  });

  describe('título', () => {
    it.each(['', '   '])('é obrigatório (%p)', (titulo) => {
      expect(camposComErro({ titulo })).toEqual(['titulo']);
    });
  });

  describe('rendimento (RN01)', () => {
    it.each([0, -1, NaN, Infinity, undefined, '8'])('rejeita a quantidade %p', (rendimentoQtd) => {
      expect(camposComErro({ rendimentoQtd })).toEqual(['rendimentoQtd']);
    });

    it('aceita quantidade fracionada', () => {
      expect(camposComErro({ rendimentoQtd: 0.5 })).toEqual([]);
    });

    it.each(['', '  ', undefined])('exige a unidade (%p)', (rendimentoUnidade) => {
      expect(camposComErro({ rendimentoUnidade })).toEqual(['rendimentoUnidade']);
    });
  });

  describe('categoria e ícone (RN06)', () => {
    it.each(CATEGORIAS)('aceita %s', (categoria) => {
      expect(camposComErro({ categoria })).toEqual([]);
    });

    it.each([undefined, '', 'pães', 'churrasco'])('rejeita %p', (categoria) => {
      expect(camposComErro({ categoria })).toEqual(['categoria']);
    });
  });

  describe('mínimo de 1 ingrediente e 1 passo (RN07)', () => {
    it('exige ingrediente', () => {
      expect(camposComErro({ ingredientes: [] })).toEqual(['ingredientes']);
    });

    it('exige passo', () => {
      expect(camposComErro({ passos: [] })).toEqual(['passos']);
    });
  });

  describe('ingredientes', () => {
    it.each(['', '  '])('exige o nome (%p)', (nome) => {
      expect(camposComErro(ingrediente({ nome }))).toEqual(['ingredientes.0.nome']);
    });

    it('aceita quantidade vazia ("a gosto")', () => {
      expect(camposComErro(ingrediente({ quantidade: null }))).toEqual([]);
    });

    it.each([0, -5, NaN])('rejeita a quantidade %p', (quantidade) => {
      expect(camposComErro(ingrediente({ quantidade }))).toEqual(['ingredientes.0.quantidade']);
    });

    it.each(UNIDADES_INGREDIENTE)('aceita a unidade %s', (unidade) => {
      expect(camposComErro(ingrediente({ unidade }))).toEqual([]);
    });

    it('rejeita unidade fora da lista', () => {
      expect(camposComErro(ingrediente({ unidade: 'kg' }))).toEqual(['ingredientes.0.unidade']);
    });

    it('aponta a posição do item com erro', () => {
      expect(
        camposComErro({
          ingredientes: [valida.ingredientes[0], { ...valida.ingredientes[0], nome: '' }],
        }),
      ).toEqual(['ingredientes.1.nome']);
    });
  });

  describe('passos', () => {
    it.each([null, undefined])('aceita passo sem timer (%p)', (duracaoSeg) => {
      expect(camposComErro(passo({ duracaoSeg }))).toEqual([]);
    });

    it.each([0, -1, 1.5, NaN])('rejeita a duração %p', (duracaoSeg) => {
      expect(camposComErro(passo({ duracaoSeg }))).toEqual(['passos.0.duracaoSeg']);
    });

    it('aceita só título ou só instrução', () => {
      expect(camposComErro(passo({ titulo: '' }))).toEqual([]);
      expect(camposComErro(passo({ instrucao: '' }))).toEqual([]);
    });

    it('rejeita passo em branco', () => {
      expect(camposComErro(passo({ titulo: ' ', instrucao: '' }))).toEqual(['passos.0.instrucao']);
    });
  });

  describe('nível e tempo total', () => {
    it('rejeita nível desconhecido', () => {
      expect(camposComErro({ nivel: 'impossivel' })).toEqual(['nivel']);
    });

    it.each([0, -10, 1.5])('rejeita o tempo total %p', (tempoTotalMin) => {
      expect(camposComErro({ tempoTotalMin })).toEqual(['tempoTotalMin']);
    });
  });

  it('devolve todos os erros de uma vez, com mensagens preenchidas', () => {
    const erros = validarReceita({ ...valida, titulo: '', ingredientes: [], passos: [] });
    expect(erros.map((e) => e.campo)).toEqual(['titulo', 'ingredientes', 'passos']);
    expect(erros.every((e) => e.mensagem.length > 0)).toBe(true);
  });
});
