import type { SQLiteDatabase } from 'expo-sqlite';

import { migrarBanco } from './migrations';
import { limparLixeiraExpirada } from './recipes-repository';
import { semearBancoVazio } from './seed-dev';

export const NOME_DO_BANCO = 'miolo.db';

/** Roda uma vez a cada abertura do app, antes de qualquer tela usar o banco. */
export async function prepararBanco(db: SQLiteDatabase): Promise<void> {
  await migrarBanco(db);
  if (__DEV__) {
    await semearBancoVazio(db);
  }
  try {
    await limparLixeiraExpirada(db, new Date());
  } catch (erro) {
    // A limpeza pode esperar a próxima abertura; não vale travar o app por ela.
    console.warn('Não foi possível limpar a lixeira.', erro);
  }
}
