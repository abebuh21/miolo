import type { SQLiteDatabase } from 'expo-sqlite';

/**
 * Uma escrita por vez em cada banco. O expo-sqlite tem uma conexão só e não aceita duas
 * transações juntas; pior, uma gravação solta feita durante a transação de outro entra nela e é
 * desfeita se ela falhar. Com a sincronização gravando em segundo plano, toda escrita depois da
 * abertura passa por aqui. Quem está na fila não pode chamar outra função que entre nela.
 */
const filas = new WeakMap<SQLiteDatabase, Promise<unknown>>();

export function naFila<T>(db: SQLiteDatabase, tarefa: () => Promise<T>): Promise<T> {
  const vez = (filas.get(db) ?? Promise.resolve()).then(tarefa);
  filas.set(
    db,
    vez.catch(() => {}),
  );
  return vez;
}

export function emTransacao<T>(db: SQLiteDatabase, tarefa: () => Promise<T>): Promise<T> {
  return naFila(db, async () => {
    let resultado!: T;
    await db.withTransactionAsync(async () => {
      resultado = await tarefa();
    });
    return resultado;
  });
}
