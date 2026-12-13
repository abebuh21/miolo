/**
 * @jest-environment node
 */
import { createHash, randomBytes } from 'node:crypto';

import {
  conferirSenha,
  criarCredencial,
  ITERACOES_ATUAIS,
  MAX_ITERACOES,
  precisaDeNovoHash,
  type CriptoDoAparelho,
} from '../password-hash';

const cripto: CriptoDoAparelho = {
  sha256: async (dados) => new Uint8Array(createHash('sha256').update(dados).digest()),
  bytesAleatorios: (n) => new Uint8Array(randomBytes(n)),
};

describe('hash de senha', () => {
  it('nunca guarda a senha em texto puro', async () => {
    const { senhaHash, sal } = await criarCredencial('senha-segura', cripto);

    expect(senhaHash).not.toContain('senha-segura');
    expect(senhaHash.startsWith(`sha256$${ITERACOES_ATUAIS}$`)).toBe(true);
    expect(sal).toMatch(/^[0-9a-f]{32}$/);
  });

  it('confere a senha certa e recusa a errada', async () => {
    const credencial = await criarCredencial('senha-segura', cripto);

    expect(await conferirSenha('senha-segura', credencial, cripto)).toBe(true);
    expect(await conferirSenha('senha-segurA', credencial, cripto)).toBe(false);
    expect(await conferirSenha('', credencial, cripto)).toBe(false);
  });

  it('o sal é diferente a cada conta, então o mesmo texto gera hashes diferentes', async () => {
    const a = await criarCredencial('mesma-senha', cripto);
    const b = await criarCredencial('mesma-senha', cripto);

    expect(a.sal).not.toBe(b.sal);
    expect(a.senhaHash).not.toBe(b.senhaHash);
  });

  it('recusa um hash em formato desconhecido', async () => {
    expect(await conferirSenha('x', { senhaHash: 'texto-solto', sal: 'aa' }, cripto)).toBe(false);
  });
});

describe('teto de iterações', () => {
  it.each([
    'sha256$0$ab',
    'sha256$-1$ab',
    'sha256$1e9$ab',
    `sha256$${MAX_ITERACOES + 1}$ab`,
    'sha256$1.5$ab',
    'sha256$abc$ab',
    'sha256$NaN$ab',
    'sha256$$ab',
    'sha256',
    'md5$10$ab',
    '',
  ])('recusa "%s" sem calcular nada', async (senhaHash) => {
    const sha256 = jest.fn(cripto.sha256);

    const confere = await conferirSenha('x', { senhaHash, sal: 'aa' }, { ...cripto, sha256 });

    expect(confere).toBe(false);
    expect(sha256).not.toHaveBeenCalled();
    expect(precisaDeNovoHash(senhaHash)).toBe(false);
  });

  it('ainda calcula no limite exato', async () => {
    const sha256 = jest.fn(async (dados: Uint8Array) => dados.slice(0, 4));

    await conferirSenha(
      'x',
      { senhaHash: `sha256$${MAX_ITERACOES}$ab`, sal: 'aa' },
      { ...cripto, sha256 },
    );

    expect(sha256).toHaveBeenCalledTimes(MAX_ITERACOES);
  });
});

describe('precisaDeNovoHash', () => {
  it('só quando o hash guardado tem menos iterações que as atuais', () => {
    expect(precisaDeNovoHash('sha256$3000$ab')).toBe(true);
    expect(precisaDeNovoHash(`sha256$${ITERACOES_ATUAIS - 1}$ab`)).toBe(true);
    expect(precisaDeNovoHash(`sha256$${ITERACOES_ATUAIS}$ab`)).toBe(false);
    expect(precisaDeNovoHash(`sha256$${ITERACOES_ATUAIS + 1}$ab`)).toBe(false);
  });
});

describe('medição de tempo', () => {
  afterEach(() => jest.restoreAllMocks());

  it('registra o tempo de criar e de conferir, sem a senha', async () => {
    const debug = jest.spyOn(console, 'debug').mockImplementation(() => {});
    const medindo = { ...cripto, medirTempo: true };

    const credencial = await criarCredencial('senha-segura', medindo);
    await conferirSenha('senha-segura', credencial, medindo);

    expect(debug.mock.calls).toEqual([
      [expect.stringMatching(/^criarCredencial \(\d+ iterações\): \d+ ms$/)],
      [expect.stringMatching(/^conferirSenha \(\d+ iterações\): \d+ ms$/)],
    ]);
  });

  it('não mede quando não foi pedido', async () => {
    const debug = jest.spyOn(console, 'debug').mockImplementation(() => {});

    await criarCredencial('senha-segura', cripto);

    expect(debug).not.toHaveBeenCalled();
  });
});
