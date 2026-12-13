import * as SecureStore from 'expo-secure-store';

import type { ArmazenamentoDeTentativas } from './login-attempts';

const CHAVE = 'miolo.tentativas';

/** O estado do limite de tentativas fica no cofre do aparelho, nunca no SQLite. */
export const armazenamentoDeTentativas: ArmazenamentoDeTentativas = {
  ler: () => SecureStore.getItemAsync(CHAVE),
  gravar: (texto) => SecureStore.setItemAsync(CHAVE, texto),
};
