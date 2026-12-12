/**
 * @jest-environment node
 */
import { createHash, randomBytes } from 'node:crypto';

import { conferirSenha, criarCredencial, ITERACOES, type CriptoDoAparelho } from '../password-hash';

const cripto: CriptoDoAparelho = {
  sha256: async (dados) => new Uint8Array(createHash('sha256').update(dados).digest()),
  bytesAleatorios: (n) => new Uint8Array(randomBytes(n)),
};

describe('hash de senha', () => {
  it('nunca guarda a senha em texto puro', async () => {
    const { senhaHash, sal } = await criarCredencial('senha-segura', cripto);

    expect(senhaHash).not.toContain('senha-segura');
    expect(senhaHash.startsWith(`sha256$${ITERACOES}$`)).toBe(true);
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
