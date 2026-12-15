import type { SQLiteDatabase } from 'expo-sqlite';

/**
 * Quando a lista de receitas salvas de cada usuário mudou pela última vez, para a sincronização
 * comparar entre aparelhos. Fica em `meta`; quem grava chama dentro da própria transação.
 */
const chave = (usuarioId: number) => `salvas.atualizada.${usuarioId}`;

export async function marcarSalvasAtualizadas(
  db: SQLiteDatabase,
  usuarioId: number,
  agora: Date,
): Promise<void> {
  await db.runAsync('INSERT OR REPLACE INTO meta (chave, valor) VALUES (?, ?)', [
    chave(usuarioId),
    agora.toISOString(),
  ]);
}

export async function esquecerDataDasSalvas(db: SQLiteDatabase, usuarioId: number): Promise<void> {
  await db.runAsync('DELETE FROM meta WHERE chave = ?', [chave(usuarioId)]);
}

/** Data ISO, ou `null` se a lista nunca mudou desde que o app passou a anotar. */
export async function obterDataDasSalvas(
  db: SQLiteDatabase,
  usuarioId: number,
): Promise<string | null> {
  const linha = await db.getFirstAsync<{ valor: string }>(
    'SELECT valor FROM meta WHERE chave = ?',
    [chave(usuarioId)],
  );
  return linha?.valor ?? null;
}
