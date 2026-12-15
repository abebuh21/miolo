import type { SQLiteDatabase } from 'expo-sqlite';

/** O estado da sincronização de cada conta do aparelho, em `meta`. */
export const chavesDeSincronizacao = (usuarioId: number) => ({
  /** Maior `servidorAtualizadoEm` já recebido (hora do servidor). */
  cursor: `sync.cursor.${usuarioId}`,
  /** Quando o último ciclo completo terminou. Só para mostrar na tela. */
  ultima: `sync.ultima.${usuarioId}`,
  /** A data das salvas já confirmada na nuvem. */
  salvasEnviada: `salvas.enviada.${usuarioId}`,
  /** Slugs vindos da nuvem que este app não conhece, para devolvê-los no envio. */
  salvasDesconhecidas: `sync.salvas.desconhecidas.${usuarioId}`,
});

export async function lerMeta(db: SQLiteDatabase, chave: string): Promise<string | null> {
  const linha = await db.getFirstAsync<{ valor: string }>(
    'SELECT valor FROM meta WHERE chave = ?',
    [chave],
  );
  return linha?.valor ?? null;
}

export async function gravarMeta(db: SQLiteDatabase, chave: string, valor: string): Promise<void> {
  await db.runAsync('INSERT OR REPLACE INTO meta (chave, valor) VALUES (?, ?)', [chave, valor]);
}

export async function apagarMeta(db: SQLiteDatabase, chave: string): Promise<void> {
  await db.runAsync('DELETE FROM meta WHERE chave = ?', [chave]);
}

export async function esquecerSincronizacao(db: SQLiteDatabase, usuarioId: number): Promise<void> {
  for (const chave of Object.values(chavesDeSincronizacao(usuarioId))) await apagarMeta(db, chave);
}
