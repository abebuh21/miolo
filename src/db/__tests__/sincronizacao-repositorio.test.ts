/**
 * @jest-environment node
 */
import type { SQLiteDatabase } from 'expo-sqlite';

import { paraDocumento, type ReceitaSincronizavel } from '@/features/sync/documento';

import { migrarBanco } from '../migrations';
import {
  atualizarReceita,
  criarReceita,
  excluirDefinitivamente,
  moverParaLixeira,
  obterReceita,
} from '../recipes-repository';
import { SCHEMA_V1, SCHEMA_V2, SCHEMA_V3, SCHEMA_V4, SCHEMA_V5 } from '../schema';
import { CATALOGO, paraNovaReceita } from '../seed-catalogo';
import {
  apagarPorUuid,
  aplicarReceitaBaixada,
  gravarCursor,
  listarExclusoesPendentes,
  listarReceitasSujas,
  marcarEnviada,
  obterCursor,
  removerExclusaoConfirmada,
} from '../sync-repository';
import { bancoEmMemoria } from '../testing/banco-em-memoria';
import { criarUsuarioDaNuvem, excluirUsuario } from '../users-repository';

const dia = (n: number) => new Date(Date.UTC(2026, 0, n, 10));

let db: SQLiteDatabase;
let ana: number;
let bia: number;

const conta = async (nome: string) =>
  (
    await criarUsuarioDaNuvem(db, {
      nome,
      email: `${nome}@exemplo.com`,
      firebaseUid: `uid-${nome}`,
    })
  ).id;

beforeEach(async () => {
  db = bancoEmMemoria();
  await db.execAsync('PRAGMA foreign_keys = ON;');
  await migrarBanco(db);
  ana = await conta('ana');
  bia = await conta('bia');
});

const criar = (dono = ana) => criarReceita(db, dono, paraNovaReceita(CATALOGO[0]), dia(1));
const sujas = (dono = ana) => listarReceitasSujas(db, dono);

async function enviarTudo(dono = ana) {
  for (const r of await sujas(dono)) await marcarEnviada(db, dono, r.uuid, r.atualizadaEm);
}

it('a migração V6 deixa sujas as receitas que já existiam', async () => {
  const antigo = bancoEmMemoria();
  for (const sql of [SCHEMA_V1, SCHEMA_V2, SCHEMA_V3, SCHEMA_V4, SCHEMA_V5]) {
    await antigo.execAsync(sql);
  }
  await antigo.execAsync('PRAGMA user_version = 5');
  await antigo.runAsync(
    `INSERT INTO recipes (titulo, categoria, icone, origem, rendimento_qtd, rendimento_unidade,
       usuario_id, criada_em, atualizada_em, uuid)
     VALUES ('Antiga', 'doces', 'doces', 'usuario', 1, 'porção', 3, 'a', 'a', 'uuid-antigo')`,
  );

  await migrarBanco(antigo);

  expect(await antigo.getFirstAsync('PRAGMA user_version')).toEqual({ user_version: 7 });
  expect((await listarReceitasSujas(antigo, 3)).map((r) => r.uuid)).toEqual(['uuid-antigo']);
});

describe('receitas sujas', () => {
  it('vêm com ingredientes e passos, só as da conta, com a lixeira', async () => {
    const { id } = await criar();
    await moverParaLixeira(db, ana, id, dia(2));
    await criar(bia);

    const [unica, ...resto] = await sujas();

    expect(resto).toEqual([]);
    expect(unica.excluidaEm).toBe(dia(2).toISOString());
    expect(unica.receita.ingredientes).toHaveLength(CATALOGO[0].ingredientes.length);
    expect(unica.receita.passos).toHaveLength(CATALOGO[0].passos.length);
  });

  it('marcar enviada limpa, e editar suja de novo', async () => {
    const { id } = await criar();
    await enviarTudo();
    expect(await sujas()).toEqual([]);

    await atualizarReceita(db, ana, id, paraNovaReceita(CATALOGO[1]), dia(2));

    expect(await sujas()).toHaveLength(1);
  });

  it('edição durante o envio continua suja', async () => {
    const { id } = await criar();
    const [enviando] = await sujas();
    await atualizarReceita(db, ana, id, paraNovaReceita(CATALOGO[1]), dia(2));

    await marcarEnviada(db, ana, enviando.uuid, enviando.atualizadaEm);

    expect(await sujas()).toHaveLength(1);
  });
});

describe('aplicar da nuvem', () => {
  const daNuvem = (base: ReceitaSincronizavel, n: number): ReceitaSincronizavel => ({
    ...base,
    atualizadaEm: dia(n).toISOString(),
    receita: {
      ...base.receita,
      titulo: 'Da nuvem',
      ingredientes: [
        { nome: 'Segundo', quantidade: 1, unidade: 'g', escala: true, substituto: null },
        { nome: 'Primeiro', quantidade: 2, unidade: 'ml', escala: false, substituto: null },
      ],
      passos: [{ titulo: 'Só um', instrucao: '', duracaoSeg: null }],
    },
  });

  it('substitui ingredientes e passos na ordem, mantendo o id, e não fica suja', async () => {
    const { id } = await criar();
    const [local] = await sujas();

    expect(await aplicarReceitaBaixada(db, ana, daNuvem(local, 3))).toBe('aplicada');

    const lida = await obterReceita(db, ana, id);
    expect(lida?.titulo).toBe('Da nuvem');
    expect(lida?.ingredientes.map((i) => i.nome)).toEqual(['Segundo', 'Primeiro']);
    expect(lida?.passos.map((p) => p.titulo)).toEqual(['Só um']);
    expect(await sujas()).toEqual([]);
  });

  it('a mesma versão não é regravada', async () => {
    const { id } = await criar();
    const [local] = await sujas();
    const antes = await obterReceita(db, ana, id);

    expect(await aplicarReceitaBaixada(db, ana, local)).toBe('igual');

    expect(await obterReceita(db, ana, id)).toEqual(antes);
    expect(await sujas()).toEqual([]);
  });

  it('a versão mais velha não vale, e a local volta a subir', async () => {
    await criar();
    const [local] = await sujas();
    await enviarTudo();
    const velha = { ...daNuvem(local, 1), atualizadaEm: '2025-01-01T00:00:00.000Z' };

    expect(await aplicarReceitaBaixada(db, ana, velha)).toBe('mantida');

    expect((await sujas()).map(paraDocumento)).toEqual([paraDocumento(local)]);
  });

  it('não mexe na receita de outra conta com o mesmo uuid', async () => {
    await criar();
    const [local] = await sujas();

    expect(await aplicarReceitaBaixada(db, bia, daNuvem(local, 3))).toBe('recusada');

    expect((await sujas())[0].receita.titulo).toBe(local.receita.titulo);
  });

  it('não traz de volta o que foi apagado aqui e ainda não subiu', async () => {
    const { id } = await criar();
    const [local] = await sujas();
    await moverParaLixeira(db, ana, id, dia(2));
    await excluirDefinitivamente(db, ana, id, dia(2));

    expect(await aplicarReceitaBaixada(db, ana, daNuvem(local, 9))).toBe('mantida');

    expect(await obterReceita(db, ana, id)).toBeNull();
  });

  it('não grava nada para uma conta que foi excluída', async () => {
    await criar();
    const [local] = await sujas();
    await excluirUsuario(db, ana);

    expect(await aplicarReceitaBaixada(db, ana, local)).toBe('recusada');

    expect(await db.getAllAsync('SELECT * FROM recipes')).toEqual([]);
  });
});

describe('exclusões', () => {
  it('apagar pela marca não anota exclusão nem toca em outra conta', async () => {
    await criar();
    const [local] = await sujas();

    expect(await apagarPorUuid(db, bia, local.uuid)).toBe(false);
    expect(await apagarPorUuid(db, ana, local.uuid)).toBe(true);

    expect(await listarExclusoesPendentes(db, ana)).toEqual([]);
    expect(await db.getAllAsync('SELECT * FROM ingredients')).toEqual([]);
  });

  it('só remove a linha confirmada, se ela não mudou, e da própria conta', async () => {
    const { id } = await criar();
    await moverParaLixeira(db, ana, id, dia(2));
    await excluirDefinitivamente(db, ana, id, dia(3));
    const [pendente] = await listarExclusoesPendentes(db, ana);

    await removerExclusaoConfirmada(db, bia, pendente);
    await removerExclusaoConfirmada(db, ana, { ...pendente, excluidaEm: 'outra' });
    expect(await listarExclusoesPendentes(db, ana)).toHaveLength(1);

    await removerExclusaoConfirmada(db, ana, pendente);
    expect(await listarExclusoesPendentes(db, ana)).toEqual([]);
  });
});

it('o cursor é por conta e some quando ela é excluída', async () => {
  await gravarCursor(db, ana, '1');
  expect(await obterCursor(db, bia)).toBeNull();

  await excluirUsuario(db, ana);
  await gravarCursor(db, ana, '2');

  expect(await obterCursor(db, ana)).toBeNull();
});
