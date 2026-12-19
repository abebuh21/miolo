/**
 * @jest-environment node
 */
import { lerDocumento, paraDocumento, type ReceitaSincronizavel } from '../documento';

const ID = '11111111-1111-4111-8111-111111111111';
const DATA = '2026-01-01T00:00:00.000Z';

const receita: ReceitaSincronizavel = {
  uuid: ID,
  icone: 'paes',
  criadaEm: DATA,
  atualizadaEm: DATA,
  excluidaEm: null,
  receita: {
    titulo: 'Pão de teste',
    categoria: 'paes',
    rendimentoQtd: 2,
    rendimentoUnidade: 'pães',
    ingredientes: [
      { nome: 'Farinha', quantidade: 500, unidade: 'g' },
      { nome: 'Sal', quantidade: null, unidade: 'pitada', escala: false, substituto: 'Nada' },
    ],
    passos: [{ titulo: 'Misturar', instrucao: '' }],
  },
};

const ler = (mudancas: Record<string, unknown> = {}, horario: string | null = '1.0', id = ID) =>
  lerDocumento({
    id,
    dados: { ...paraDocumento(receita), ...mudancas },
    servidorAtualizadoEm: horario,
  });

describe('receita para documento', () => {
  it('leva todas as chaves, com null no que falta e as listas na ordem', () => {
    const documento = paraDocumento(receita);

    expect(Object.keys(documento)).toHaveLength(14);
    expect(documento).toMatchObject({ nivel: null, tempoTotalMin: null, videoUrl: null });
    expect(documento.ingredientes.map((i) => i.nome)).toEqual(['Farinha', 'Sal']);
    expect(documento.ingredientes[0]).toMatchObject({ escala: true, substituto: null });
    expect(documento.passos[0]).toEqual({ titulo: 'Misturar', instrucao: '', duracaoSeg: null });
  });

  it('volta igual', () => {
    const lido = ler();

    expect(lido.tipo).toBe('receita');
    expect(lido.tipo === 'receita' && paraDocumento(lido.receita)).toEqual(paraDocumento(receita));
  });
});

describe('documento recusado', () => {
  const ingrediente = paraDocumento(receita).ingredientes[0];
  const passo = paraDocumento(receita).passos[0];

  it.each<[string, Record<string, unknown>, string]>([
    ['número como texto', { rendimentoQtd: '2' }, 'tipo'],
    ['título que não é texto', { titulo: 5 }, 'tipo'],
    ['lista que não é lista', { ingredientes: {} }, 'tipo'],
    ['ingrediente que não é objeto', { ingredientes: ['farinha'] }, 'tipo'],
    ['escala como texto', { ingredientes: [{ ...ingrediente, escala: 'sim' }] }, 'tipo'],
    ['passo sem instrução', { passos: [{ titulo: 'x', duracaoSeg: null }] }, 'tipo'],
    ['chave a mais', { admin: true }, 'chaves'],
    ['101 ingredientes', { ingredientes: Array(101).fill(ingrediente) }, 'limite'],
    ['101 passos', { passos: Array(101).fill(passo) }, 'limite'],
    ['título acima do limite', { titulo: 'a'.repeat(61) }, 'limite'],
    ['instrução acima do limite', { passos: [{ ...passo, instrucao: 'a'.repeat(2001) }] }, 'limite'],
    ['ícone enorme', { icone: 'a'.repeat(81) }, 'limite'],
    ['categoria desconhecida', { categoria: 'churrasco' }, 'invalida'],
    ['unidade desconhecida', { ingredientes: [{ ...ingrediente, unidade: 'kg' }] }, 'invalida'],
    ['sem ingredientes', { ingredientes: [] }, 'invalida'],
    ['data fora do formato', { atualizadaEm: '01/01/2026' }, 'data'],
    ['data da lixeira inválida', { excluidaEm: 'ontem' }, 'data'],
    ['uuid diferente do id', { uuid: '22222222-2222-4222-8222-222222222222' }, 'id'],
  ])('%s', (_, mudancas, motivo) => {
    expect(ler(mudancas)).toEqual({ tipo: 'recusado', motivo });
  });

  it('chave faltando', () => {
    const { titulo: _, ...semTitulo } = paraDocumento(receita);

    expect(lerDocumento({ id: ID, dados: semTitulo, servidorAtualizadoEm: '1.0' })).toEqual({
      tipo: 'recusado',
      motivo: 'chaves',
    });
  });

  it('sem o horário do servidor', () => {
    expect(ler({}, null)).toEqual({ tipo: 'recusado', motivo: 'data' });
  });

  it('id que não é uuid', () => {
    expect(ler({ uuid: 'abc' }, '1.0', 'abc')).toEqual({ tipo: 'recusado', motivo: 'id' });
  });
});

it('reconhece a marca de exclusão', () => {
  const dados = { uuid: ID, apagada: true, apagadaEm: DATA };

  expect(lerDocumento({ id: ID, dados, servidorAtualizadoEm: '1.0' })).toEqual({
    tipo: 'marca',
    uuid: ID,
  });
});
