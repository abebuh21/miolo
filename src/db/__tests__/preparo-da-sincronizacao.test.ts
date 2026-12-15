/**
 * @jest-environment node
 */
import type { SQLiteDatabase } from 'expo-sqlite';

import { obterDataDasSalvas } from '../data-das-salvas';
import { migrarBanco } from '../migrations';
import {
  criarReceita,
  limparLixeiraExpirada,
  listarReceitas,
  moverParaLixeira,
  obterReceita,
  removerDeMinhas,
  restaurarDaLixeira,
  salvarNativaEmMinhas,
} from '../recipes-repository';
import { CATALOGO, paraNovaReceita, semearCatalogo } from '../seed-catalogo';
import { bancoEmMemoria } from '../testing/banco-em-memoria';
import {
  adotarReceitasDoVisitante,
  criarUsuario,
  criarUsuarioDaNuvem,
  excluirUsuario,
} from '../users-repository';

const USUARIO = 7;
const dia = (n: number) => new Date(Date.UTC(2026, 0, n, 10));
const iso = (n: number) => dia(n).toISOString();

let db: SQLiteDatabase;
let nativa: number;
let outraNativa: number;

beforeEach(async () => {
  db = bancoEmMemoria();
  await migrarBanco(db);
  await semearCatalogo(db);
  [{ id: nativa }, { id: outraNativa }] = await listarReceitas(db, 0, { aba: 'catalogo' });
});

const criar = () => criarReceita(db, USUARIO, paraNovaReceita(CATALOGO[0]), dia(1));
const ler = (id: number) => obterReceita(db, USUARIO, id);

describe('datas na lixeira', () => {
  it('mover grava a exclusão e a atualização', async () => {
    const { id } = await criar();

    await moverParaLixeira(db, USUARIO, id, dia(2));

    expect(await ler(id)).toMatchObject({ excluidaEm: iso(2), atualizadaEm: iso(2) });
  });

  it('restaurar grava a atualização e zera a exclusão', async () => {
    const { id } = await criar();
    await moverParaLixeira(db, USUARIO, id, dia(2));

    await restaurarDaLixeira(db, USUARIO, id, dia(3));

    expect(await ler(id)).toMatchObject({ excluidaEm: null, atualizadaEm: iso(3) });
  });

  it('o prazo de 30 dias segue a exclusão, não a atualização', async () => {
    const { id } = await criar();
    await moverParaLixeira(db, USUARIO, id, dia(2));
    await restaurarDaLixeira(db, USUARIO, id, dia(3));
    await moverParaLixeira(db, USUARIO, id, dia(10));
    // Uma atualização antiga ou recente não muda a contagem.
    await db.runAsync('UPDATE recipes SET atualizada_em = ? WHERE id = ?', [iso(1), id]);

    expect(await limparLixeiraExpirada(db, dia(2 + 30))).toBe(0);
    expect(await limparLixeiraExpirada(db, dia(10 + 29))).toBe(0);
    expect(await limparLixeiraExpirada(db, dia(10 + 30))).toBe(1);
  });
});

describe('data da última mudança das salvas', () => {
  const data = (usuarioId = USUARIO) => obterDataDasSalvas(db, usuarioId);

  it('começa vazia', async () => {
    expect(await data()).toBeNull();
  });

  it('salvar e tirar gravam a hora da mudança', async () => {
    await salvarNativaEmMinhas(db, USUARIO, nativa, dia(1), dia(2));
    expect(await data()).toBe(iso(2));

    await removerDeMinhas(db, USUARIO, nativa, dia(3));
    expect(await data()).toBe(iso(3));
  });

  it('desfazer mantém a posição antiga e anota a mudança de agora', async () => {
    await salvarNativaEmMinhas(db, USUARIO, nativa, dia(1), dia(5));

    expect((await ler(nativa))?.salvaEm).toBe(iso(1));
    expect(await data()).toBe(iso(5));
  });

  it('sem mudança, não grava', async () => {
    await removerDeMinhas(db, USUARIO, nativa, dia(1));
    expect(await data()).toBeNull();

    await salvarNativaEmMinhas(db, USUARIO, nativa, dia(2), dia(2));
    await salvarNativaEmMinhas(db, USUARIO, nativa, dia(3), dia(3));
    expect(await data()).toBe(iso(2));
  });

  it('dois toques em seguida gravam os dois', async () => {
    await Promise.all([
      salvarNativaEmMinhas(db, USUARIO, nativa),
      salvarNativaEmMinhas(db, USUARIO, outraNativa),
    ]);

    expect(await listarReceitas(db, USUARIO, { aba: 'minhas' })).toHaveLength(2);
  });

  it('uma falha não trava as próximas', async () => {
    await expect(salvarNativaEmMinhas(db, USUARIO, 999_999)).rejects.toThrow();

    await salvarNativaEmMinhas(db, USUARIO, nativa, dia(1), dia(1));
    expect(await data()).toBe(iso(1));
  });

  it('a adoção anota na conta e esquece a do visitante', async () => {
    await salvarNativaEmMinhas(db, 0, nativa, dia(1), dia(1));
    const { id } = await criarUsuarioDaNuvem(db, {
      nome: 'Ana',
      email: 'ana@exemplo.com',
      firebaseUid: 'uid-de-teste',
    });

    await adotarReceitasDoVisitante(db, id, dia(4));

    expect(await data(id)).toBe(iso(4));
    expect(await data(0)).toBeNull();
  });

  it('adotar sem salvas não grava', async () => {
    const { id } = await criarUsuarioDaNuvem(db, {
      nome: 'Ana',
      email: 'ana@exemplo.com',
      firebaseUid: 'uid-de-teste',
    });

    await adotarReceitasDoVisitante(db, id, dia(4));

    expect(await data(id)).toBeNull();
  });

  it('a primeira conta local anota o que adotou, e excluir a conta apaga a data', async () => {
    await salvarNativaEmMinhas(db, 0, nativa, dia(1), dia(1));

    const { id } = await criarUsuario(
      db,
      { nome: 'Ana', email: 'ana@exemplo.com', senhaHash: 'x', sal: 'y' },
      dia(2),
    );
    expect(await data(id)).toBe(iso(2));
    expect(await data(0)).toBeNull();

    await excluirUsuario(db, id);
    expect(await data(id)).toBeNull();
  });
});
