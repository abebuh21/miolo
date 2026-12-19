/**
 * @jest-environment node
 */
import { randomUUID } from 'expo-crypto';

import { migrarBanco } from '../migrations';
import { SCHEMA_V1, SCHEMA_V2, SCHEMA_V3 } from '../schema';
import { bancoEmMemoria } from '../testing/banco-em-memoria';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const AGORA = '2026-01-01T00:00:00.000Z';

type Banco = ReturnType<typeof bancoEmMemoria>;

/** Um banco como o publicado antes da V4, com catálogo e receitas do usuário. */
async function bancoNaVersao3(): Promise<Banco> {
  const db = bancoEmMemoria();
  await db.execAsync('PRAGMA foreign_keys = ON;');
  await db.execAsync(SCHEMA_V1);
  await db.execAsync(SCHEMA_V2);
  await db.execAsync(SCHEMA_V3);
  await db.execAsync('PRAGMA user_version = 3');

  const inserir = (titulo: string, origem: string, excluidaEm: string | null, dono: number) =>
    db.runAsync(
      `INSERT INTO recipes (titulo, categoria, icone, origem, rendimento_qtd, rendimento_unidade,
         excluida_em, usuario_id, criada_em, atualizada_em)
       VALUES (?, 'doces', 'doces', ?, 1, 'porção', ?, ?, ?, ?)`,
      [titulo, origem, excluidaEm, dono, AGORA, AGORA],
    );
  await inserir('Do catálogo', 'nativa', null, 0);
  await inserir('Sem conta', 'usuario', null, 0);
  await inserir('Da conta', 'usuario', null, 1);
  await inserir('Na lixeira', 'usuario', AGORA, 1);
  await db.runAsync(
    "INSERT INTO ingredients (receita_id, posicao, nome, unidade) VALUES (3, 0, 'Açúcar', 'g')",
  );
  await db.runAsync(
    "INSERT INTO steps (receita_id, posicao, titulo, instrucao) VALUES (3, 0, 'Misture', 'Bem.')",
  );
  await db.runAsync(
    'INSERT INTO receitas_salvas (usuario_id, receita_id, salva_em) VALUES (1, 1, ?)',
    [AGORA],
  );
  return db;
}

const receitas = (db: Banco) =>
  db.getAllAsync<Record<string, unknown> & { titulo: string; uuid: string | null }>(
    'SELECT * FROM recipes ORDER BY id',
  );

const tudoDasOutrasTabelas = async (db: Banco) => ({
  ingredientes: await db.getAllAsync('SELECT * FROM ingredients'),
  passos: await db.getAllAsync('SELECT * FROM steps'),
  salvas: await db.getAllAsync('SELECT * FROM receitas_salvas'),
});

describe('migração da base da nuvem (V4)', () => {
  it('dá uuid às receitas do usuário, com e sem lixeira, e não às do catálogo', async () => {
    const db = await bancoNaVersao3();

    await migrarBanco(db);

    const [catalogo, ...doUsuario] = await receitas(db);
    expect(catalogo.uuid).toBeNull();
    for (const receita of doUsuario) expect(receita.uuid).toMatch(UUID);
    expect(new Set(doUsuario.map((r) => r.uuid)).size).toBe(3);
  });

  it('não perde nem altera dados', async () => {
    const db = await bancoNaVersao3();
    const antes = await receitas(db);
    const outrasAntes = await tudoDasOutrasTabelas(db);

    await migrarBanco(db);

    // `enviada_em` é da V6.
    expect((await receitas(db)).map(({ uuid, enviada_em, ...resto }) => resto)).toEqual(antes);
    expect(await tudoDasOutrasTabelas(db)).toEqual(outrasAntes);
    expect(await db.getAllAsync('SELECT * FROM exclusoes_pendentes')).toEqual([]);
    expect(await db.getFirstAsync('PRAGMA user_version')).toEqual({ user_version: 7 });
  });

  it('rodar de novo não duplica nem muda os uuids', async () => {
    const db = await bancoNaVersao3();
    await migrarBanco(db);
    const primeira = await receitas(db);

    await migrarBanco(db);

    expect(await receitas(db)).toEqual(primeira);
  });

  it('se falhar no meio, o banco continua na V3 e a próxima abertura completa', async () => {
    const db = await bancoNaVersao3();
    jest
      .mocked(randomUUID)
      .mockImplementationOnce(() => '11111111-1111-4111-8111-111111111111')
      .mockImplementationOnce(() => {
        throw new Error('falhou');
      });

    await expect(migrarBanco(db)).rejects.toThrow('falhou');

    expect(await db.getFirstAsync('PRAGMA user_version')).toEqual({ user_version: 3 });
    expect((await receitas(db))[0]).not.toHaveProperty('uuid');

    await migrarBanco(db);
    expect((await receitas(db))[1].uuid).toMatch(UUID);
  });

  it('não aceita uuid repetido e cria o índice das exclusões por usuário', async () => {
    const db = await bancoNaVersao3();
    await migrarBanco(db);
    const [, primeira] = await receitas(db);

    await expect(
      db.runAsync('UPDATE recipes SET uuid = ? WHERE id = 3', [primeira.uuid]),
    ).rejects.toThrow();

    const indices = await db.getAllAsync<{ name: string }>(
      "SELECT name FROM sqlite_master WHERE type = 'index'",
    );
    expect(indices.map((i) => i.name)).toEqual(
      expect.arrayContaining(['idx_recipes_uuid', 'idx_exclusoes_usuario']),
    );
  });
});
