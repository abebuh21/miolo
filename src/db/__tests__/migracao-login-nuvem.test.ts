/**
 * @jest-environment node
 */
import { conferirSenha, SENHA_NA_NUVEM } from '@/features/auth/password-hash';

import { migrarBanco } from '../migrations';
import { SCHEMA_V1, SCHEMA_V2, SCHEMA_V3, SCHEMA_V4 } from '../schema';
import { bancoEmMemoria } from '../testing/banco-em-memoria';
import {
  adotarReceitasDoVisitante,
  contarReceitasDoVisitante,
  criarUsuarioDaNuvem,
  obterUsuarioPorEmail,
  obterUsuarioPorFirebaseUid,
  obterUsuarioPorId,
} from '../users-repository';

const AGORA = '2026-01-01T00:00:00.000Z';

type Banco = ReturnType<typeof bancoEmMemoria>;

/** Um banco como o publicado antes da V5, com uma conta local e receitas de dois donos. */
async function bancoNaVersao4(): Promise<Banco> {
  const db = bancoEmMemoria();
  await db.execAsync('PRAGMA foreign_keys = ON;');
  for (const sql of [SCHEMA_V1, SCHEMA_V2, SCHEMA_V3, SCHEMA_V4]) await db.execAsync(sql);
  await db.execAsync('PRAGMA user_version = 4');

  await db.runAsync(
    `INSERT INTO usuarios (nome, email, senha_hash, sal, criado_em)
     VALUES ('Ana', 'ana@exemplo.com', 'sha256$10000$abc', 'aa', ?)`,
    [AGORA],
  );
  const inserir = (titulo: string, origem: string, excluidaEm: string | null, dono: number) =>
    db.runAsync(
      `INSERT INTO recipes (titulo, categoria, icone, origem, rendimento_qtd, rendimento_unidade,
         excluida_em, usuario_id, criada_em, atualizada_em)
       VALUES (?, 'doces', 'doces', ?, 1, 'porção', ?, ?, ?, ?)`,
      [titulo, origem, excluidaEm, dono, AGORA, AGORA],
    );
  await inserir('Do catálogo', 'nativa', null, 0);
  await inserir('Sem conta', 'usuario', null, 0);
  await inserir('Sem conta, na lixeira', 'usuario', AGORA, 0);
  await inserir('Da Ana', 'usuario', null, 1);
  await db.runAsync(
    'INSERT INTO receitas_salvas (usuario_id, receita_id, salva_em) VALUES (0, 1, ?), (1, 1, ?)',
    [AGORA, AGORA],
  );
  return db;
}

const donos = async (db: Banco) =>
  (await db.getAllAsync<{ usuario_id: number }>('SELECT usuario_id FROM recipes ORDER BY id')).map(
    (linha) => linha.usuario_id,
  );

const salvas = (db: Banco) =>
  db.getAllAsync('SELECT usuario_id, receita_id FROM receitas_salvas ORDER BY usuario_id');

const naNuvem = { nome: ' Bia ', email: 'Bia@Exemplo.com', firebaseUid: 'uid-de-teste' };

describe('migração da conta na nuvem (V5)', () => {
  it('mantém os dados e deixa as contas antigas sem uid', async () => {
    const db = await bancoNaVersao4();
    const antes = await db.getAllAsync('SELECT * FROM recipes');

    await migrarBanco(db);

    expect(await db.getFirstAsync('PRAGMA user_version')).toEqual({ user_version: 7 });
    // A V6 só acrescenta `enviada_em`, vazia.
    expect(await db.getAllAsync('SELECT * FROM recipes')).toEqual(
      antes.map((linha) => ({ ...(linha as object), enviada_em: null })),
    );
    expect(await obterUsuarioPorId(db, 1)).toMatchObject({
      email: 'ana@exemplo.com',
      senhaHash: 'sha256$10000$abc',
      firebaseUid: null,
    });
  });

  it('não repete uid nem e-mail de conta local', async () => {
    const db = await bancoNaVersao4();
    await migrarBanco(db);
    await criarUsuarioDaNuvem(db, naNuvem);

    await expect(
      criarUsuarioDaNuvem(db, { ...naNuvem, email: 'outra@exemplo.com' }),
    ).rejects.toThrow();
    await expect(
      db.runAsync(
        `INSERT INTO usuarios (nome, email, senha_hash, sal, criado_em)
         VALUES ('Outra', 'ana@exemplo.com', 'x', 'y', ?)`,
        [AGORA],
      ),
    ).rejects.toThrow();
  });
});

describe('usuário da nuvem', () => {
  it('é achado pelo uid, sem senha no aparelho', async () => {
    const db = await bancoNaVersao4();
    await migrarBanco(db);

    const criado = await criarUsuarioDaNuvem(db, naNuvem);

    expect(criado).toMatchObject({ nome: 'Bia', email: 'bia@exemplo.com' });
    expect(criado).not.toHaveProperty('firebaseUid');
    expect(await obterUsuarioPorFirebaseUid(db, 'uid-de-teste')).toMatchObject({
      id: criado.id,
      senhaHash: SENHA_NA_NUVEM,
      sal: '',
    });
    expect(await obterUsuarioPorFirebaseUid(db, 'outro')).toBeNull();
    // O login local não enxerga a conta.
    expect(await obterUsuarioPorEmail(db, 'bia@exemplo.com')).toBeNull();
  });

  it('convive com a conta local antiga de mesmo e-mail, sem se ligar a ela', async () => {
    const db = await bancoNaVersao4();
    await migrarBanco(db);

    const criado = await criarUsuarioDaNuvem(db, { ...naNuvem, email: 'ana@exemplo.com' });

    expect(criado.id).not.toBe(1);
    expect((await obterUsuarioPorEmail(db, 'ana@exemplo.com'))?.id).toBe(1);
    expect(await donos(db)).toEqual([0, 0, 0, 1]);
  });

  it('o marcador nunca confere como senha', async () => {
    const cripto = {
      sha256: async () => new Uint8Array(32),
      bytesAleatorios: (n: number) => new Uint8Array(n),
    };

    for (const senha of ['', SENHA_NA_NUVEM, 'qualquer-senha']) {
      expect(await conferirSenha(senha, { senhaHash: SENHA_NA_NUVEM, sal: '' }, cripto)).toBe(
        false,
      );
    }
  });
});

describe('receitas do visitante', () => {
  async function comContaNaNuvem() {
    const db = await bancoNaVersao4();
    await migrarBanco(db);
    const { id } = await criarUsuarioDaNuvem(db, naNuvem);
    return { db, id };
  }

  it('conta só as criadas sem conta e fora da lixeira', async () => {
    const { db } = await comContaNaNuvem();

    expect(await contarReceitasDoVisitante(db)).toBe(1);
  });

  it('a adoção mexe só no que é do visitante', async () => {
    const { db, id } = await comContaNaNuvem();

    await adotarReceitasDoVisitante(db, id);

    // Catálogo fica com 0; a receita da Ana não muda; a lixeira do visitante vai junto.
    expect(await donos(db)).toEqual([0, id, id, 1]);
    expect(await salvas(db)).toEqual([
      { usuario_id: 1, receita_id: 1 },
      { usuario_id: id, receita_id: 1 },
    ]);
  });

  it('não falha quando a conta já tinha salvo a mesma receita do catálogo', async () => {
    const { db, id } = await comContaNaNuvem();
    await db.runAsync(
      'INSERT INTO receitas_salvas (usuario_id, receita_id, salva_em) VALUES (?, 1, ?)',
      [id, AGORA],
    );

    await adotarReceitasDoVisitante(db, id);

    expect(await salvas(db)).toHaveLength(2);
  });

  it('é atômica: se uma parte falha, nada muda', async () => {
    const { db, id } = await comContaNaNuvem();
    await db.execAsync(
      `CREATE TRIGGER falha BEFORE DELETE ON receitas_salvas
       BEGIN SELECT RAISE(ABORT, 'disco cheio'); END`,
    );

    await expect(adotarReceitasDoVisitante(db, id)).rejects.toThrow();

    expect(await donos(db)).toEqual([0, 0, 0, 1]);
    expect(await salvas(db)).toHaveLength(2);
  });

  it('recusa uma conta que não existe', async () => {
    const { db } = await comContaNaNuvem();

    await expect(adotarReceitasDoVisitante(db, 99)).rejects.toThrow();
    expect(await donos(db)).toEqual([0, 0, 0, 1]);
  });
});
