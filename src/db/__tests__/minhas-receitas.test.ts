/**
 * @jest-environment node
 */
/// <reference types="node" />
import type { SQLiteDatabase } from 'expo-sqlite';
import { DatabaseSync, type SQLInputValue } from 'node:sqlite';

import { migrarBanco } from '../migrations';
import {
  atualizarReceita,
  contarMinhasReceitas,
  criarReceita,
  listarReceitas,
  moverParaLixeira,
  obterReceita,
  removerDeMinhas,
  salvarNativaEmMinhas,
} from '../recipes-repository';
import { CATALOGO, CATALOGO_VERSAO, paraNovaReceita, semearCatalogo } from '../seed-catalogo';

/** SQLite real em memória, com a parte da API do expo-sqlite que o app usa. */
function bancoEmMemoria() {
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

const ONTEM = new Date('2026-01-01T10:00:00.000Z');
const HOJE = new Date('2026-01-02T10:00:00.000Z');

let db: SQLiteDatabase;
let nativa: number;

beforeEach(async () => {
  db = bancoEmMemoria();
  await migrarBanco(db);
  await semearCatalogo(db);
  [{ id: nativa }] = await listarReceitas(db, { aba: 'catalogo' });
});

const minhas = () => listarReceitas(db, { aba: 'minhas' });

const criarDoUsuario = () => criarReceita(db, paraNovaReceita(CATALOGO[0]));

describe('salvar uma receita do catálogo (RF05)', () => {
  it('coloca em Minhas Receitas, como receita do catálogo, e sobe o contador', async () => {
    await salvarNativaEmMinhas(db, nativa);

    expect(await minhas()).toEqual([expect.objectContaining({ id: nativa, origem: 'nativa' })]);
    expect(await contarMinhasReceitas(db)).toBe(1);
  });

  it('não altera a receita original', async () => {
    const antes = await obterReceita(db, nativa);

    await salvarNativaEmMinhas(db, nativa, HOJE);

    expect(await obterReceita(db, nativa)).toEqual({ ...antes, salvaEm: HOJE.toISOString() });
  });

  it('salvar de novo não duplica nem muda a data original', async () => {
    await salvarNativaEmMinhas(db, nativa, ONTEM);
    await salvarNativaEmMinhas(db, nativa, HOJE);

    expect(await contarMinhasReceitas(db)).toBe(1);
    expect((await obterReceita(db, nativa))?.salvaEm).toBe(ONTEM.toISOString());
  });

  it('continua salva depois de uma atualização do catálogo', async () => {
    await salvarNativaEmMinhas(db, nativa, ONTEM);

    await semearCatalogo(db, { versao: CATALOGO_VERSAO + 1 });

    expect(await minhas()).toEqual([
      expect.objectContaining({ id: nativa, salvaEm: ONTEM.toISOString() }),
    ]);
  });
});

describe('tirar de Minhas Receitas (RN04 e RN05)', () => {
  it('tira de lá, desce o contador e mantém no catálogo', async () => {
    const totalNoCatalogo = (await listarReceitas(db, { aba: 'catalogo' })).length;
    await salvarNativaEmMinhas(db, nativa);

    await removerDeMinhas(db, nativa);

    expect(await minhas()).toEqual([]);
    expect(await contarMinhasReceitas(db)).toBe(0);
    expect(await listarReceitas(db, { aba: 'catalogo' })).toHaveLength(totalNoCatalogo);
  });

  it('tirar de novo não dá erro', async () => {
    await removerDeMinhas(db, nativa);

    await expect(removerDeMinhas(db, nativa)).resolves.toBeUndefined();
  });

  it('desfazer com a data original devolve a receita à mesma posição', async () => {
    const [, outra] = await listarReceitas(db, { aba: 'catalogo' });
    await salvarNativaEmMinhas(db, nativa, ONTEM);
    await salvarNativaEmMinhas(db, outra.id, HOJE);
    await removerDeMinhas(db, nativa);

    await salvarNativaEmMinhas(db, nativa, ONTEM);

    expect((await minhas()).map((r) => r.id)).toEqual([outra.id, nativa]);
  });

  it('não vale para receitas do usuário', async () => {
    const { id } = await criarDoUsuario();

    await expect(removerDeMinhas(db, id)).rejects.toMatchObject({ codigo: 'RECEITA_DO_USUARIO' });
    expect(await contarMinhasReceitas(db)).toBe(1);
  });

  it('receitas do catálogo não podem ser editadas nem excluídas', async () => {
    await expect(atualizarReceita(db, nativa, paraNovaReceita(CATALOGO[1]))).rejects.toMatchObject({
      codigo: 'RECEITA_NATIVA',
    });
    await expect(moverParaLixeira(db, nativa, HOJE)).rejects.toMatchObject({
      codigo: 'RECEITA_NATIVA',
    });
  });
});
