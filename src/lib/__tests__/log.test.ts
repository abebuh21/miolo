/**
 * @jest-environment node
 */
import { registrarAviso, registrarDebug, registrarErro } from '../log';

const ambiente = globalThis as unknown as { __DEV__: boolean };
const original = ambiente.__DEV__;

let saidas: Record<'error' | 'warn' | 'debug', jest.SpyInstance>;

beforeEach(() => {
  saidas = {
    error: jest.spyOn(console, 'error').mockImplementation(() => {}),
    warn: jest.spyOn(console, 'warn').mockImplementation(() => {}),
    debug: jest.spyOn(console, 'debug').mockImplementation(() => {}),
  };
});

afterEach(() => {
  ambiente.__DEV__ = original;
  jest.restoreAllMocks();
});

const erroComDados = () =>
  Object.assign(new TypeError('falhou para ana@exemplo.com'), { codigo: 'EMAIL_EM_USO' });

describe.each([
  ['registrarErro', registrarErro, 'error'],
  ['registrarAviso', registrarAviso, 'warn'],
  ['registrarDebug', registrarDebug, 'debug'],
] as const)('%s', (_nome, registrar, saida) => {
  it('em desenvolvimento imprime o contexto e o objeto inteiro', () => {
    ambiente.__DEV__ = true;
    const erro = erroComDados();

    registrar('Não foi possível salvar.', erro);

    expect(saidas[saida]).toHaveBeenCalledWith('Não foi possível salvar.', erro);
  });

  it('em produção imprime só o contexto, o nome e o código', () => {
    ambiente.__DEV__ = false;

    registrar('Não foi possível salvar.', erroComDados());

    expect(saidas[saida].mock.calls).toEqual([
      ['Não foi possível salvar.', 'TypeError', 'EMAIL_EM_USO'],
    ]);
  });

  it('sem erro, imprime só o contexto', () => {
    for (const dev of [true, false]) {
      ambiente.__DEV__ = dev;
      registrar('Só o contexto.');
    }

    expect(saidas[saida].mock.calls).toEqual([['Só o contexto.'], ['Só o contexto.']]);
  });
});

describe('em produção', () => {
  beforeEach(() => {
    ambiente.__DEV__ = false;
  });

  it('usa o `code` dos erros nativos quando não há `codigo`', () => {
    registrarAviso('ctx', Object.assign(new Error('segredo'), { code: 'ERR_SECURESTORE' }));

    expect(saidas.warn.mock.calls).toEqual([['ctx', 'Error', 'ERR_SECURESTORE']]);
  });

  it('mostra o código dos erros do Firebase Authentication', () => {
    registrarErro('ctx', { code: 'auth/internal-error' });

    expect(saidas.error.mock.calls).toEqual([['ctx', 'auth/internal-error']]);
  });

  it.each([
    ['um texto', 'ana@exemplo.com'],
    ['um número', 42],
    ['null', null],
    ['um objeto com dados', { email: 'ana@exemplo.com' }],
    ['um nome que não é identificador', { name: 'Erro de ana@exemplo.com', codigo: 7 }],
  ])('não imprime nada de %s', (_descricao, lancado) => {
    registrarAviso('ctx', lancado);

    expect(saidas.warn.mock.calls).toEqual([['ctx']]);
  });
});
