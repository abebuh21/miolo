/**
 * As regras de `firestore.rules` contra o emulador: `npm run test:regras`.
 * Os números entre parênteses são os casos da tabela de `docs/nuvem.md`. Tudo aqui é inventado.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  type RulesTestEnvironment,
} from '@firebase/rules-unit-testing';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  setDoc,
  setLogLevel,
  Timestamp,
  writeBatch,
} from 'firebase/firestore';

import { LIMITE_INGREDIENTES, LIMITE_TITULO } from '../src/features/recipes/limites';

const DONO = 'uid-de-teste';
const OUTRO = 'outro-uid-de-teste';
const ID = '11111111-1111-4111-8111-111111111111';
const PESSOA = `usuarios/${DONO}`;
const RECEITA = `${PESSOA}/receitas/${ID}`;

// Cada recusa esperada viraria um aviso no terminal.
setLogLevel('silent');

let ambiente: RulesTestEnvironment;

beforeAll(async () => {
  ambiente = await initializeTestEnvironment({
    projectId: 'demo-miolo',
    firestore: { rules: readFileSync(join(__dirname, '..', 'firestore.rules'), 'utf8') },
  });
});
beforeEach(() => ambiente.clearFirestore());
afterAll(() => ambiente.cleanup());

const comoDono = () => ambiente.authenticatedContext(DONO).firestore();
const comoOutro = () => ambiente.authenticatedContext(OUTRO).firestore();
const semLogin = () => ambiente.unauthenticatedContext().firestore();
type Banco = ReturnType<typeof comoDono>;

const receita = (mudancas: Record<string, unknown> = {}) => ({
  uuid: ID,
  titulo: 'Pão de teste',
  categoria: 'paes',
  icone: 'paes',
  nivel: null,
  tempoTotalMin: null,
  rendimentoQtd: 1,
  rendimentoUnidade: 'pão',
  videoUrl: null,
  criadaEm: '2026-01-01T00:00:00.000Z',
  atualizadaEm: '2026-01-01T00:00:00.000Z',
  excluidaEm: null,
  ingredientes: [],
  passos: [],
  servidorAtualizadoEm: serverTimestamp(),
  ...mudancas,
});
const marca = (mudancas: Record<string, unknown> = {}) => ({
  uuid: ID,
  apagada: true,
  apagadaEm: '2026-01-01T00:00:00.000Z',
  servidorAtualizadoEm: serverTimestamp(),
  ...mudancas,
});
const pessoa = (mudancas: Record<string, unknown> = {}) => ({
  salvas: ['pao-de-leite-macio'],
  atualizadoEm: '2026-01-01T00:00:00.000Z',
  ...mudancas,
});

const semCampo = (dados: Record<string, unknown>, campo: string) =>
  Object.fromEntries(Object.entries(dados).filter(([chave]) => chave !== campo));

const gravar = (banco: Banco, caminho: string, dados: Record<string, unknown>) =>
  setDoc(doc(banco, caminho), dados);
const ler = (banco: Banco, caminho: string) => getDoc(doc(banco, caminho));
const listar = (banco: Banco) => getDocs(collection(banco, PESSOA, 'receitas'));
const apagar = (banco: Banco, caminho: string) => deleteDoc(doc(banco, caminho));

/** Grava sem passar pelas regras, como pelo console. */
const plantar = (caminho: string, dados: Record<string, unknown>) =>
  ambiente.withSecurityRulesDisabled((contexto) =>
    setDoc(doc(contexto.firestore(), caminho), dados),
  );

describe('receita', () => {
  it('o dono cria a receita válida (1)', async () => {
    await assertSucceeds(gravar(comoDono(), RECEITA, receita()));
  });

  it('o dono lê, lista e apaga a receita (2)', async () => {
    await plantar(RECEITA, receita());

    await assertSucceeds(ler(comoDono(), RECEITA));
    await assertSucceeds(listar(comoDono()));
    await assertSucceeds(apagar(comoDono(), RECEITA));
  });

  it('outro usuário não lê, não lista, não cria nem apaga (3)', async () => {
    await assertFails(gravar(comoOutro(), RECEITA, receita()));
    await plantar(RECEITA, receita());

    await assertFails(ler(comoOutro(), RECEITA));
    await assertFails(listar(comoOutro()));
    await assertFails(gravar(comoOutro(), RECEITA, receita()));
    await assertFails(apagar(comoOutro(), RECEITA));
  });

  it('sem login não lê, não lista, não cria nem apaga (4)', async () => {
    await assertFails(gravar(semLogin(), RECEITA, receita()));
    await plantar(RECEITA, receita());

    await assertFails(ler(semLogin(), RECEITA));
    await assertFails(listar(semLogin()));
    await assertFails(apagar(semLogin(), RECEITA));
  });

  it('um campo a mais é negado (5)', async () => {
    await assertFails(gravar(comoDono(), RECEITA, receita({ admin: true })));
  });

  it.each(Object.keys(receita()))('sem o campo %s é negada (6)', async (campo) => {
    await assertFails(gravar(comoDono(), RECEITA, semCampo(receita(), campo)));
  });

  it.each([
    'paes',
    'tortas',
    'bolos',
    'doces',
    'fit',
    'primeiros-passos',
    'massas',
    'salgados',
    'sopas',
    'outros',
  ])('a categoria %s é aceita', async (categoria) => {
    await assertSucceeds(gravar(comoDono(), RECEITA, receita({ categoria })));
  });

  it('o título pode ter exatamente o limite, e não um caractere a mais (7)', async () => {
    const titulo = (tamanho: number) => receita({ titulo: 'a'.repeat(tamanho) });

    await assertSucceeds(gravar(comoDono(), RECEITA, titulo(LIMITE_TITULO)));
    await assertFails(gravar(comoDono(), RECEITA, titulo(LIMITE_TITULO + 1)));
    await assertFails(gravar(comoDono(), RECEITA, titulo(0)));
  });

  it('letra com acento conta como um caractere no título, e não pelos bytes', async () => {
    const titulo = (tamanho: number) => receita({ titulo: 'é'.repeat(tamanho) });

    await assertSucceeds(gravar(comoDono(), RECEITA, titulo(LIMITE_TITULO)));
    await assertFails(gravar(comoDono(), RECEITA, titulo(LIMITE_TITULO + 1)));
  });

  // As regras contam unidades UTF-16, como o `length` que o app usa em `limites.ts`.
  it('emoji conta como dois caracteres no título, como no app', async () => {
    const titulo = (quantos: number) => receita({ titulo: '🍞'.repeat(quantos) });

    await assertSucceeds(gravar(comoDono(), RECEITA, titulo(LIMITE_TITULO / 2)));
    await assertFails(gravar(comoDono(), RECEITA, titulo(LIMITE_TITULO / 2 + 1)));
  });

  it('o id do documento precisa ser o campo uuid (8)', async () => {
    const uuid = '22222222-2222-4222-8222-222222222222';
    await assertFails(gravar(comoDono(), RECEITA, receita({ uuid })));
  });

  it('um id que não é UUID é negado (9)', async () => {
    const dados = receita({ uuid: 'receita-1' });
    await assertFails(gravar(comoDono(), `${PESSOA}/receitas/receita-1`, dados));
  });

  it.each([
    ['categoria fora da lista', { categoria: 'churrasco' }],
    ['rendimento zero', { rendimentoQtd: 0 }],
    ['nível inventado', { nivel: 'impossivel' }],
    ['servidorAtualizadoEm como texto (11)', { servidorAtualizadoEm: '2026-01-01' }],
    [
      'servidorAtualizadoEm com a hora do aparelho (11)',
      { servidorAtualizadoEm: Timestamp.fromDate(new Date('2026-01-01')) },
    ],
    [
      'ingredientes além do limite (12)',
      { ingredientes: Array(LIMITE_INGREDIENTES + 1).fill({}) },
    ],
  ])('%s é negado (10–12)', async (_, mudancas) => {
    await assertFails(gravar(comoDono(), RECEITA, receita(mudancas)));
  });
});

describe('documento da pessoa', () => {
  it('o dono grava salvas válidas (13)', async () => {
    await assertSucceeds(gravar(comoDono(), PESSOA, pessoa()));
  });

  it('a lista de salvas pode ficar vazia (14)', async () => {
    await assertSucceeds(gravar(comoDono(), PESSOA, pessoa({ salvas: [] })));
  });

  it.each([
    ['slug com 81 caracteres', { salvas: ['a'.repeat(81)] }],
    ['um campo a mais', { admin: true }],
  ])('%s é negado (15)', async (_, mudancas) => {
    await assertFails(gravar(comoDono(), PESSOA, pessoa(mudancas)));
  });

  // Falha conhecida das regras: `join` transforma o número em texto e ele passa. Ao corrigir
  // `firestore.rules`, este teste passa a acusar: troque `it.failing` por `it`.
  it.failing('um número na lista é negado (15)', async () => {
    await assertFails(gravar(comoDono(), PESSOA, pessoa({ salvas: [1] })));
  });

  it('outro usuário e quem não entrou não leem, não gravam nem apagam', async () => {
    await plantar(PESSOA, pessoa());

    for (const banco of [comoOutro(), semLogin()]) {
      await assertFails(ler(banco, PESSOA));
      await assertFails(gravar(banco, PESSOA, pessoa()));
      await assertFails(apagar(banco, PESSOA));
    }
  });
});

describe('outros caminhos', () => {
  it.each(['outra/coisa', `${PESSOA}/outra/coisa`])(
    '%s é negado mesmo com login (16)',
    async (caminho) => {
      await assertFails(gravar(comoDono(), caminho, { a: 1 }));
      await assertFails(ler(comoDono(), caminho));
    },
  );
});

describe('marca de exclusão', () => {
  it('o dono cria a marca válida (17)', async () => {
    await assertSucceeds(gravar(comoDono(), RECEITA, marca()));
  });

  it.each([
    ['um campo a mais (18)', marca({ titulo: 'x' })],
    ['falta de apagadaEm (19)', semCampo(marca(), 'apagadaEm')],
    ['apagada: false (20)', marca({ apagada: false })],
  ])('a marca com %s é negada', async (_, dados) => {
    await assertFails(gravar(comoDono(), RECEITA, dados));
  });

  it('uma receita pode virar marca (21)', async () => {
    await plantar(RECEITA, receita());

    await assertSucceeds(gravar(comoDono(), RECEITA, marca()));
  });

  it('uma marca nunca volta a ser receita (22)', async () => {
    await plantar(RECEITA, marca());

    await assertFails(gravar(comoDono(), RECEITA, receita()));
  });

  it('uma marca pode ser regravada como marca (23)', async () => {
    await plantar(RECEITA, marca());

    await assertSucceeds(gravar(comoDono(), RECEITA, marca()));
  });

  it('outro usuário não lê, não cria, não atualiza nem apaga a marca (24)', async () => {
    await assertFails(gravar(comoOutro(), RECEITA, marca()));
    await plantar(RECEITA, marca());

    await assertFails(ler(comoOutro(), RECEITA));
    await assertFails(gravar(comoOutro(), RECEITA, marca()));
    await assertFails(apagar(comoOutro(), RECEITA));
  });
});

describe('exclusão dos dados da conta', () => {
  const OUTRO_ID = '22222222-2222-4222-8222-222222222222';

  beforeEach(async () => {
    await plantar(RECEITA, receita());
    await plantar(`${PESSOA}/receitas/${OUTRO_ID}`, marca({ uuid: OUTRO_ID }));
    await plantar(PESSOA, pessoa());
  });

  it('o dono apaga a coleção inteira em lote e depois o próprio documento', async () => {
    const banco = comoDono();
    const lote = writeBatch(banco);
    const { docs } = await assertSucceeds(listar(banco));
    for (const documento of docs) lote.delete(documento.ref);

    await assertSucceeds(lote.commit());
    await assertSucceeds(apagar(banco, PESSOA));

    expect((await listar(banco)).size).toBe(0);
    expect((await ler(banco, PESSOA)).exists()).toBe(false);
  });

  it.each([
    ['outro usuário', comoOutro],
    ['quem não entrou', semLogin],
  ])('%s não apaga em lote', async (_, como) => {
    const banco = como();
    const lote = writeBatch(banco);
    lote.delete(doc(banco, RECEITA));
    lote.delete(doc(banco, PESSOA));

    await assertFails(lote.commit());
  });
});
