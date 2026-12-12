import type { SQLiteDatabase } from 'expo-sqlite';

import { SCHEMA_V1, SCHEMA_V2, SCHEMA_V3 } from './schema';

/** A posição na lista é a versão: o primeiro item leva o banco à versão 1. */
const MIGRACOES: string[] = [SCHEMA_V1, SCHEMA_V2, SCHEMA_V3];

export async function migrarBanco(db: SQLiteDatabase): Promise<void> {
  // Os PRAGMAs ficam fora da transação; `foreign_keys` vale só para a conexão atual.
  await db.execAsync('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;');

  const linha = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
  const versaoAtual = linha?.user_version ?? 0;

  for (let versao = versaoAtual + 1; versao <= MIGRACOES.length; versao++) {
    // Se algo falhar, nem as tabelas nem o número da versão são gravados.
    await db.withTransactionAsync(async () => {
      await db.execAsync(MIGRACOES[versao - 1]);
      await db.execAsync(`PRAGMA user_version = ${versao}`);
    });
  }
}
