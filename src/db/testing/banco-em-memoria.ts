/// <reference types="node" />
import type { SQLiteDatabase } from 'expo-sqlite';
import { DatabaseSync, type SQLInputValue } from 'node:sqlite';

/** SQLite real em memória, com a parte da API do expo-sqlite que o app usa. */
export function bancoEmMemoria() {
  const sqlite = new DatabaseSync(':memory:');
  return {
    execAsync: async (sql: string) => sqlite.exec(sql),
    runAsync: async (sql: string, parametros: SQLInputValue[] = []) => {
      const { changes, lastInsertRowid } = sqlite.prepare(sql).run(...parametros);
      return { changes: Number(changes), lastInsertRowId: Number(lastInsertRowid) };
    },
    getFirstAsync: async (sql: string, parametros: SQLInputValue[] = []) =>
      sqlite.prepare(sql).get(...parametros) ?? null,
    getAllAsync: async (sql: string, parametros: SQLInputValue[] = []) =>
      sqlite.prepare(sql).all(...parametros),
    withTransactionAsync: async (tarefa: () => Promise<void>) => {
      sqlite.exec('BEGIN');
      try {
        await tarefa();
        sqlite.exec('COMMIT');
      } catch (erro) {
        sqlite.exec('ROLLBACK');
        throw erro;
      }
    },
  } as unknown as SQLiteDatabase;
}
