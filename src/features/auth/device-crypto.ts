import { CryptoDigestAlgorithm, digest, getRandomBytes } from 'expo-crypto';

import type { CriptoDoAparelho } from './password-hash';

export const criptoDoAparelho: CriptoDoAparelho = {
  sha256: async (dados) =>
    new Uint8Array(await digest(CryptoDigestAlgorithm.SHA256, new Uint8Array(dados))),
  bytesAleatorios: (quantidade) => getRandomBytes(quantidade),
  medirTempo: true,
};
