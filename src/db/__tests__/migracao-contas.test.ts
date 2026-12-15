/**
 * @jest-environment node
 */
import { migrarBanco } from '../migrations';
import { SCHEMA_V1, SCHEMA_V2 } from '../schema';
import { bancoEmMemoria } from '../testing/banco-em-memoria';

async function colunas(db: ReturnType<typeof bancoEmMemoria>, tabela: string) {
  const linhas = await db.getAllAsync<{ name: string }>(`PRAGMA table_info(${tabela})`);
  return linhas.map((l) => l.name);
}

describe('migração das contas (V3)', () => {
  it('cria as tabelas e colunas em um banco novo', async () => {
    const db = bancoEmMemoria();
    await migrarBanco(db);

    expect(await colunas(db, 'usuarios')).toEqual([
      'id',
      'nome',
      'email',
      'senha_hash',
      'sal',
      'foto_uri',
      'criado_em',
      'firebase_uid',
    ]);
    expect(await colunas(db, 'recipes')).toEqual(
      expect.arrayContaining(['usuario_id', 'excluida_em']),
    );
    expect(await db.getFirstAsync('PRAGMA user_version')).toEqual({ user_version: 6 });
  });

  it('cria os índices de e-mail e de (usuario_id, excluida_em)', async () => {
    const db = bancoEmMemoria();
    await migrarBanco(db);

    const indices = await db.getAllAsync<{ name: string }>(
      "SELECT name FROM sqlite_master WHERE type = 'index'",
    );
    expect(indices.map((i) => i.name)).toEqual(
      expect.arrayContaining(['idx_usuarios_email', 'idx_recipes_usuario_excluida']),
    );
  });

  it('rejeita e-mail repetido e e-mail com maiúsculas', async () => {
    const db = bancoEmMemoria();
    await migrarBanco(db);
    const inserir = (email: string) =>
      db.runAsync(
        'INSERT INTO usuarios (nome, email, senha_hash, sal, criado_em) VALUES (?, ?, ?, ?, ?)',
        ['Ana', email, 'h', 's', '2026-01-01T00:00:00.000Z'],
      );

    await inserir('ana@exemplo.com');
    await expect(inserir('ana@exemplo.com')).rejects.toThrow();
    await expect(inserir('Outra@Exemplo.com')).rejects.toThrow();
  });

  it('preserva os dados de um banco que já estava na versão 2', async () => {
    const db = bancoEmMemoria();
    await db.execAsync('PRAGMA foreign_keys = ON;');
    await db.execAsync(SCHEMA_V1);
    await db.execAsync(SCHEMA_V2);
    await db.execAsync('PRAGMA user_version = 2');

    const agora = '2026-01-01T00:00:00.000Z';
    const inserir = (titulo: string, origem: string, salvaEm: string | null) =>
      db.runAsync(
        `INSERT INTO recipes (titulo, categoria, icone, origem, rendimento_qtd, rendimento_unidade,
           salva_em, criada_em, atualizada_em) VALUES (?, 'doces', 'doces', ?, 1, 'porção', ?, ?, ?)`,
        [titulo, origem, salvaEm, agora, agora],
      );
    await inserir('Brigadeiro', 'usuario', agora);
    await inserir('Pão de queijo', 'nativa', agora);
    await inserir('Bolo', 'nativa', null);

    await migrarBanco(db);

    const receitas = await db.getAllAsync<{
      titulo: string;
      usuario_id: number;
      salva_em: string | null;
    }>('SELECT titulo, usuario_id, salva_em FROM recipes ORDER BY id');
    expect(receitas).toEqual([
      { titulo: 'Brigadeiro', usuario_id: 0, salva_em: agora },
      { titulo: 'Pão de queijo', usuario_id: 0, salva_em: null },
      { titulo: 'Bolo', usuario_id: 0, salva_em: null },
    ]);
    expect(await db.getAllAsync('SELECT * FROM receitas_salvas')).toEqual([
      { usuario_id: 0, receita_id: 2, salva_em: agora },
    ]);
  });
});
