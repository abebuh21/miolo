/**
 * @jest-environment node
 */
import type { SQLiteDatabase } from 'expo-sqlite';

import { CATEGORIAS } from '@/features/recipes/types';

import { migrarBanco } from '../migrations';
import { listarReceitas, salvarNativaEmMinhas } from '../recipes-repository';
import { CATALOGO, CATALOGO_VERSAO, semearCatalogo } from '../seed-catalogo';
import { bancoEmMemoria } from '../testing/banco-em-memoria';

const USUARIO = 1;
const AGORA = new Date('2026-01-01T10:00:00.000Z');
/** O catálogo da versão 2 tinha as 32 primeiras receitas. */
const DA_VERSAO_2 = CATALOGO.filter((item) => item.id_catalogo <= 32);

let db: SQLiteDatabase;

beforeEach(async () => {
  db = bancoEmMemoria();
  await migrarBanco(db);
});

const catalogo = () => listarReceitas(db, USUARIO, { aba: 'catalogo' });

describe('catálogo da versão 3', () => {
  it('a versão do catálogo é 3 e ele tem 132 receitas, 100 novas', () => {
    expect(CATALOGO_VERSAO).toBe(3);
    expect(CATALOGO).toHaveLength(132);
    expect(DA_VERSAO_2).toHaveLength(32);
  });

  it('semeia as 132 receitas, de todas as 10 categorias, num banco novo', async () => {
    await semearCatalogo(db);

    const receitas = await catalogo();
    expect(receitas).toHaveLength(132);
    expect([...new Set(receitas.map((r) => r.categoria))].sort()).toEqual([...CATEGORIAS].sort());
  });

  it('quem estava na versão 2 recebe as 100 novas, sem mudar as 32 antigas nem as salvas', async () => {
    await semearCatalogo(db, { itens: DA_VERSAO_2, versao: 2 });
    const antigas = await catalogo();
    expect(antigas).toHaveLength(32);
    await salvarNativaEmMinhas(db, USUARIO, antigas[0].id, AGORA);

    await semearCatalogo(db);

    const depois = await catalogo();
    expect(depois).toHaveLength(132);
    for (const antiga of antigas) {
      expect(depois.find((r) => r.id === antiga.id)?.titulo).toBe(antiga.titulo);
    }
    const salvas = await listarReceitas(db, USUARIO, { aba: 'minhas' });
    expect(salvas.map((r) => r.id)).toEqual([antigas[0].id]);
  });

  it('semear a mesma versão de novo não faz nada', async () => {
    await semearCatalogo(db);
    await db.runAsync("UPDATE recipes SET titulo = 'Mexida' WHERE slug = ?", [CATALOGO[0].slug]);

    await semearCatalogo(db);

    expect(await db.getFirstAsync('SELECT titulo FROM recipes WHERE slug = ?', [CATALOGO[0].slug])).toEqual({
      titulo: 'Mexida',
    });
  });
});
