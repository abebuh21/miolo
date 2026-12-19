/**
 * @jest-environment node
 */
import { migrarBanco } from '../migrations';
import {
  SCHEMA_V1,
  SCHEMA_V2,
  SCHEMA_V3,
  SCHEMA_V4,
  SCHEMA_V5,
  SCHEMA_V6,
} from '../schema';
import { bancoEmMemoria } from '../testing/banco-em-memoria';

const AGORA = '2026-01-01T00:00:00.000Z';
const UUID = '11111111-1111-4111-8111-111111111111';

type Banco = ReturnType<typeof bancoEmMemoria>;

/** Um banco como o publicado antes da V7: receitas de cada categoria antiga, com tudo que aponta para elas. */
async function bancoNaVersao6(): Promise<Banco> {
  const db = bancoEmMemoria();
  await db.execAsync('PRAGMA foreign_keys = ON;');
  for (const sql of [SCHEMA_V1, SCHEMA_V2, SCHEMA_V3, SCHEMA_V4, SCHEMA_V5, SCHEMA_V6]) {
    await db.execAsync(sql);
  }
  await db.execAsync('PRAGMA user_version = 6');

  const inserir = (
    titulo: string,
    categoria: string,
    origem: string,
    slug: string | null,
    uuid: string | null,
    excluidaEm: string | null = null,
  ) =>
    db.runAsync(
      `INSERT INTO recipes (titulo, categoria, icone, origem, nivel, tempo_total_min, rendimento_qtd,
         rendimento_unidade, video_url, excluida_em, slug, usuario_id, uuid, enviada_em, criada_em,
         atualizada_em)
       VALUES (?, ?, ?, ?, 'facil', 30, 2.5, 'porções', 'https://exemplo.com/v', ?, ?, 1, ?, ?, ?, ?)`,
      [titulo, categoria, categoria, origem, excluidaEm, slug, uuid, AGORA, AGORA, AGORA],
    );
  await inserir('Pão do catálogo', 'paes', 'nativa', 'pao-do-catalogo', null);
  await inserir('Torta', 'tortas', 'nativa', 'torta', null);
  await inserir('Bolo', 'bolos', 'usuario', null, UUID);
  await inserir('Doce na lixeira', 'doces', 'usuario', null, '22222222-2222-4222-8222-222222222222', AGORA);
  await inserir('Outra', 'outros', 'usuario', null, null);

  await db.runAsync(
    `INSERT INTO ingredients (receita_id, posicao, nome, quantidade, unidade, escala, substituto)
     VALUES (3, 0, 'Farinha', 200, 'g', 1, 'Aveia'), (3, 1, 'Sal', NULL, 'pitada', 0, NULL),
            (1, 0, 'Água', 300, 'ml', 1, NULL)`,
  );
  await db.runAsync(
    `INSERT INTO steps (receita_id, posicao, titulo, instrucao, duracao_seg)
     VALUES (3, 0, 'Misture', 'Bem.', 60), (3, 1, 'Asse', 'Até dourar.', NULL)`,
  );
  await db.runAsync(
    'INSERT INTO receitas_salvas (usuario_id, receita_id, salva_em) VALUES (0, 1, ?), (1, 2, ?)',
    [AGORA, AGORA],
  );
  await db.runAsync(
    'INSERT INTO exclusoes_pendentes (uuid, usuario_id, excluida_em) VALUES (?, 1, ?)',
    ['33333333-3333-4333-8333-333333333333', AGORA],
  );
  return db;
}

const tudo = async (db: Banco) => ({
  receitas: await db.getAllAsync('SELECT * FROM recipes ORDER BY id'),
  ingredientes: await db.getAllAsync('SELECT * FROM ingredients ORDER BY id'),
  passos: await db.getAllAsync('SELECT * FROM steps ORDER BY id'),
  salvas: await db.getAllAsync('SELECT * FROM receitas_salvas ORDER BY usuario_id, receita_id'),
  exclusoes: await db.getAllAsync('SELECT * FROM exclusoes_pendentes'),
});

const inserirReceita = (db: Banco, categoria: string, uuid: string | null = null) =>
  db.runAsync(
    `INSERT INTO recipes (titulo, categoria, icone, origem, rendimento_qtd, rendimento_unidade,
       uuid, criada_em, atualizada_em)
     VALUES ('Nova', ?, ?, 'usuario', 1, 'porção', ?, ?, ?)`,
    [categoria, categoria, uuid, AGORA, AGORA],
  );

describe('migração das categorias novas (V7)', () => {
  it('leva o banco da versão 6 para a 7', async () => {
    const db = await bancoNaVersao6();
    await migrarBanco(db);

    expect(await db.getFirstAsync('PRAGMA user_version')).toEqual({ user_version: 7 });
  });

  it('não perde nem altera receitas, ingredientes, passos, salvas e exclusões pendentes', async () => {
    const db = await bancoNaVersao6();
    const antes = await tudo(db);

    await migrarBanco(db);

    expect(antes.receitas).toHaveLength(5);
    expect(antes.ingredientes).toHaveLength(3);
    expect(antes.passos).toHaveLength(2);
    expect(antes.salvas).toHaveLength(2);
    expect(await tudo(db)).toEqual(antes);
  });

  it('não deixa tabela temporária para trás', async () => {
    const db = await bancoNaVersao6();
    await migrarBanco(db);

    const nomes = await db.getAllAsync<{ name: string }>(
      "SELECT name FROM sqlite_master WHERE type = 'table' AND name LIKE '\\_%' ESCAPE '\\'",
    );
    expect(nomes).toEqual([]);
  });

  it.each(['fit', 'primeiros-passos', 'massas', 'salgados', 'sopas'])(
    'passa a aceitar a categoria %s',
    async (categoria) => {
      const db = await bancoNaVersao6();
      await migrarBanco(db);

      await inserirReceita(db, categoria);

      expect(await db.getFirstAsync('SELECT categoria FROM recipes WHERE id = 6')).toEqual({
        categoria,
      });
    },
  );

  it('continua recusando uma categoria que não existe', async () => {
    const db = await bancoNaVersao6();
    await migrarBanco(db);

    await expect(inserirReceita(db, 'churrasco')).rejects.toThrow();
  });

  it('mantém as regras da tabela: rendimento positivo e catálogo fora da lixeira', async () => {
    const db = await bancoNaVersao6();
    await migrarBanco(db);

    await expect(
      db.runAsync('UPDATE recipes SET rendimento_qtd = 0 WHERE id = 1'),
    ).rejects.toThrow();
    await expect(
      db.runAsync('UPDATE recipes SET excluida_em = ? WHERE id = 1', [AGORA]),
    ).rejects.toThrow();
  });

  it('mantém os índices, inclusive os únicos de slug e uuid', async () => {
    const db = await bancoNaVersao6();
    await migrarBanco(db);

    const indices = await db.getAllAsync<{ name: string }>(
      "SELECT name FROM sqlite_master WHERE type = 'index' AND tbl_name = 'recipes' AND name LIKE 'idx_%' ORDER BY name",
    );
    expect(indices.map((i) => i.name)).toEqual([
      'idx_recipes_categoria',
      'idx_recipes_excluida_em',
      'idx_recipes_origem',
      'idx_recipes_salva_em',
      'idx_recipes_slug',
      'idx_recipes_usuario_excluida',
      'idx_recipes_uuid',
    ]);
    await expect(inserirReceita(db, 'fit', UUID)).rejects.toThrow();
    await expect(
      db.runAsync(
        `INSERT INTO recipes (titulo, categoria, icone, origem, rendimento_qtd, rendimento_unidade,
           slug, criada_em, atualizada_em)
         VALUES ('Repetida', 'paes', 'paes', 'nativa', 1, 'pão', 'torta', ?, ?)`,
        [AGORA, AGORA],
      ),
    ).rejects.toThrow();
  });

  it('apagar uma receita continua levando ingredientes, passos e salvas junto', async () => {
    const db = await bancoNaVersao6();
    await migrarBanco(db);

    await db.runAsync('DELETE FROM recipes WHERE id = 3');
    await db.runAsync('DELETE FROM recipes WHERE id = 1');

    expect(await db.getAllAsync('SELECT * FROM ingredients')).toEqual([]);
    expect(await db.getAllAsync('SELECT * FROM steps')).toEqual([]);
    expect(await db.getAllAsync('SELECT receita_id FROM receitas_salvas')).toEqual([
      { receita_id: 2 },
    ]);
  });

  it('as chaves estrangeiras continuam valendo', async () => {
    const db = await bancoNaVersao6();
    await migrarBanco(db);

    await expect(
      db.runAsync(
        "INSERT INTO ingredients (receita_id, posicao, nome, unidade) VALUES (999, 0, 'Órfão', 'g')",
      ),
    ).rejects.toThrow();
  });

  it('rodar de novo não muda nada', async () => {
    const db = await bancoNaVersao6();
    await migrarBanco(db);
    const depois = await tudo(db);

    await migrarBanco(db);

    expect(await tudo(db)).toEqual(depois);
  });

  it('um banco novo chega à mesma estrutura, aceitando as 10 categorias', async () => {
    const db = bancoEmMemoria();
    await migrarBanco(db);

    expect(await db.getFirstAsync('PRAGMA user_version')).toEqual({ user_version: 7 });
    for (const categoria of ['paes', 'sopas', 'outros']) {
      await inserirReceita(db, categoria);
    }
    expect(await db.getAllAsync('SELECT categoria FROM recipes ORDER BY id')).toHaveLength(3);
  });
});
