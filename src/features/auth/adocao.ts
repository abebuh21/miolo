import type { SQLiteDatabase } from 'expo-sqlite';

import { adotarReceitasDoVisitante, contarReceitasDoVisitante } from '@/db/users-repository';

/** A pergunta "levar para a conta?" é feita uma vez por conta; a resposta fica em `meta`. */
const chave = (usuarioId: number) => `nuvem.adocao.${usuarioId}`;

/** Quantas receitas do modo sem conta oferecer a quem entrou. 0: não perguntar. */
export async function receitasAOferecer(db: SQLiteDatabase, usuarioId: number): Promise<number> {
  const respondida = await db.getFirstAsync<{ valor: string }>(
    'SELECT valor FROM meta WHERE chave = ?',
    [chave(usuarioId)],
  );
  return respondida ? 0 : contarReceitasDoVisitante(db);
}

export async function responderAdocao(
  db: SQLiteDatabase,
  usuarioId: number,
  levar: boolean,
): Promise<void> {
  if (levar) await adotarReceitasDoVisitante(db, usuarioId);
  await db.runAsync('INSERT OR REPLACE INTO meta (chave, valor) VALUES (?, ?)', [
    chave(usuarioId),
    levar ? 'levar' : 'deixar',
  ]);
}
