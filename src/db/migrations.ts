import { randomUUID } from 'expo-crypto';
import type { SQLiteDatabase } from 'expo-sqlite';

import {
  SCHEMA_V1,
  SCHEMA_V2,
  SCHEMA_V3,
  SCHEMA_V4,
  SCHEMA_V5,
  SCHEMA_V6,
  SCHEMA_V7,
} from './schema';

type Migracao = {
  sql: string;
  /** O que o SQL sozinho não faz; roda depois dele, na mesma transação. */
  preencher?: (db: SQLiteDatabase) => Promise<void>;
};

async function darUuidAsReceitasDoUsuario(db: SQLiteDatabase): Promise<void> {
  const semUuid = await db.getAllAsync<{ id: number }>(
    "SELECT id FROM recipes WHERE origem = 'usuario' AND uuid IS NULL",
  );
  for (const { id } of semUuid) {
    await db.runAsync('UPDATE recipes SET uuid = ? WHERE id = ?', [randomUUID(), id]);
  }
}

/** A posição na lista é a versão: o primeiro item leva o banco à versão 1. */
const MIGRACOES: Migracao[] = [
  { sql: SCHEMA_V1 },
  { sql: SCHEMA_V2 },
  { sql: SCHEMA_V3 },
  { sql: SCHEMA_V4, preencher: darUuidAsReceitasDoUsuario },
  { sql: SCHEMA_V5 },
  { sql: SCHEMA_V6 },
  { sql: SCHEMA_V7 },
];

export async function migrarBanco(db: SQLiteDatabase): Promise<void> {
  // Os PRAGMAs ficam fora da transação; `foreign_keys` vale só para a conexão atual.
  await db.execAsync('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;');

  const linha = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
  const versaoAtual = linha?.user_version ?? 0;

  for (let versao = versaoAtual + 1; versao <= MIGRACOES.length; versao++) {
    // Se algo falhar, nem as tabelas nem o número da versão são gravados.
    await db.withTransactionAsync(async () => {
      const { sql, preencher } = MIGRACOES[versao - 1];
      await db.execAsync(sql);
      await preencher?.(db);
      await db.execAsync(`PRAGMA user_version = ${versao}`);
    });
  }
}
