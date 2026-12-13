import type { SQLiteDatabase } from 'expo-sqlite';

import { registrarAviso } from '@/lib/log';

import { migrarBanco } from './migrations';
import { limparLixeiraExpirada } from './recipes-repository';
import { semearCatalogo } from './seed-catalogo';
import { semearBancoVazio } from './seed-dev';

export const NOME_DO_BANCO = 'miolo.db';

/** Roda uma vez a cada abertura do app, antes de qualquer tela usar o banco. */
export async function prepararBanco(db: SQLiteDatabase): Promise<void> {
  await migrarBanco(db);
  // Antes do catálogo, porque o exemplo de desenvolvimento só entra em banco vazio.
  if (__DEV__) {
    await semearBancoVazio(db);
  }
  try {
    await semearCatalogo(db);
  } catch (erro) {
    // Em desenvolvimento o erro precisa aparecer; no app publicado, abre com o catálogo anterior.
    if (__DEV__) throw erro;
    registrarAviso('Não foi possível carregar o catálogo.', erro);
  }
  try {
    await limparLixeiraExpirada(db, new Date());
  } catch (erro) {
    // A limpeza pode esperar a próxima abertura; não vale travar o app por ela.
    registrarAviso('Não foi possível limpar a lixeira.', erro);
  }
}
