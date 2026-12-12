/**
 * @jest-environment node
 */
/// <reference types="node" />
import type { SQLiteDatabase } from 'expo-sqlite';

import { migrarBanco } from '../migrations';
import { bancoEmMemoria } from '../testing/banco-em-memoria';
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

const USUARIO = 1;
const ONTEM = new Date('2026-01-01T10:00:00.000Z');
const HOJE = new Date('2026-01-02T10:00:00.000Z');

let db: SQLiteDatabase;
let nativa: number;

beforeEach(async () => {
  db = bancoEmMemoria();
  await migrarBanco(db);
  await semearCatalogo(db);
  [{ id: nativa }] = await listarReceitas(db, USUARIO, { aba: 'catalogo' });
});

const minhas = () => listarReceitas(db, USUARIO, { aba: 'minhas' });

const criarDoUsuario = () => criarReceita(db, USUARIO, paraNovaReceita(CATALOGO[0]));

describe('salvar uma receita do catálogo (RF05)', () => {
  it('coloca em Minhas Receitas, como receita do catálogo, e sobe o contador', async () => {
    await salvarNativaEmMinhas(db, USUARIO, nativa);

    expect(await minhas()).toEqual([expect.objectContaining({ id: nativa, origem: 'nativa' })]);
    expect(await contarMinhasReceitas(db, USUARIO)).toBe(1);
  });

  it('não altera a receita original', async () => {
    const antes = await obterReceita(db, USUARIO, nativa);

    await salvarNativaEmMinhas(db, USUARIO, nativa, HOJE);

    expect(await obterReceita(db, USUARIO, nativa)).toEqual({
      ...antes,
      salvaEm: HOJE.toISOString(),
    });
  });

  it('salvar de novo não duplica nem muda a data original', async () => {
    await salvarNativaEmMinhas(db, USUARIO, nativa, ONTEM);
    await salvarNativaEmMinhas(db, USUARIO, nativa, HOJE);

    expect(await contarMinhasReceitas(db, USUARIO)).toBe(1);
    expect((await obterReceita(db, USUARIO, nativa))?.salvaEm).toBe(ONTEM.toISOString());
  });

  it('continua salva depois de uma atualização do catálogo', async () => {
    await salvarNativaEmMinhas(db, USUARIO, nativa, ONTEM);

    await semearCatalogo(db, { versao: CATALOGO_VERSAO + 1 });

    expect(await minhas()).toEqual([
      expect.objectContaining({ id: nativa, salvaEm: ONTEM.toISOString() }),
    ]);
  });
});

describe('tirar de Minhas Receitas (RN04 e RN05)', () => {
  it('tira de lá, desce o contador e mantém no catálogo', async () => {
    const totalNoCatalogo = (await listarReceitas(db, USUARIO, { aba: 'catalogo' })).length;
    await salvarNativaEmMinhas(db, USUARIO, nativa);

    await removerDeMinhas(db, USUARIO, nativa);

    expect(await minhas()).toEqual([]);
    expect(await contarMinhasReceitas(db, USUARIO)).toBe(0);
    expect(await listarReceitas(db, USUARIO, { aba: 'catalogo' })).toHaveLength(totalNoCatalogo);
  });

  it('tirar de novo não dá erro', async () => {
    await removerDeMinhas(db, USUARIO, nativa);

    await expect(removerDeMinhas(db, USUARIO, nativa)).resolves.toBeUndefined();
  });

  it('desfazer com a data original devolve a receita à mesma posição', async () => {
    const [, outra] = await listarReceitas(db, USUARIO, { aba: 'catalogo' });
    await salvarNativaEmMinhas(db, USUARIO, nativa, ONTEM);
    await salvarNativaEmMinhas(db, USUARIO, outra.id, HOJE);
    await removerDeMinhas(db, USUARIO, nativa);

    await salvarNativaEmMinhas(db, USUARIO, nativa, ONTEM);

    expect((await minhas()).map((r) => r.id)).toEqual([outra.id, nativa]);
  });

  it('não vale para receitas do usuário', async () => {
    const { id } = await criarDoUsuario();

    await expect(removerDeMinhas(db, USUARIO, id)).rejects.toMatchObject({
      codigo: 'RECEITA_DO_USUARIO',
    });
    expect(await contarMinhasReceitas(db, USUARIO)).toBe(1);
  });

  it('receitas do catálogo não podem ser editadas nem excluídas', async () => {
    await expect(
      atualizarReceita(db, USUARIO, nativa, paraNovaReceita(CATALOGO[1])),
    ).rejects.toMatchObject({
      codigo: 'RECEITA_NATIVA',
    });
    await expect(moverParaLixeira(db, USUARIO, nativa, HOJE)).rejects.toMatchObject({
      codigo: 'RECEITA_NATIVA',
    });
  });
});
