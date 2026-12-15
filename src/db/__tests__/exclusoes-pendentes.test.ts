/**
 * @jest-environment node
 */
import type { SQLiteDatabase } from 'expo-sqlite';

import type { NovaReceita } from '@/features/recipes/types';

import { migrarBanco } from '../migrations';
import {
  criarReceita,
  esvaziarLixeira,
  excluirDefinitivamente,
  limparLixeiraExpirada,
  moverParaLixeira,
  restaurarDaLixeira,
} from '../recipes-repository';
import { semearCatalogo } from '../seed-catalogo';
import { bancoEmMemoria } from '../testing/banco-em-memoria';
import { criarUsuario, excluirUsuario } from '../users-repository';

const USUARIO = 1;
const OUTRO = 2;
const HA_MUITO = new Date('2026-01-01T00:00:00.000Z');
const AGORA = new Date('2026-03-01T00:00:00.000Z');

const RECEITA: NovaReceita = {
  titulo: 'Bolo de teste',
  categoria: 'bolos',
  rendimentoQtd: 1,
  rendimentoUnidade: 'forma',
  ingredientes: [{ nome: 'Farinha', quantidade: 200, unidade: 'g' }],
  passos: [{ titulo: 'Asse', instrucao: 'Por 40 minutos.' }],
};

let db: SQLiteDatabase;

beforeEach(async () => {
  db = bancoEmMemoria();
  await migrarBanco(db);
});

async function criar(usuarioId = USUARIO) {
  const { id } = await criarReceita(db, usuarioId, RECEITA, HA_MUITO);
  const linha = await db.getFirstAsync<{ uuid: string }>(
    'SELECT uuid FROM recipes WHERE id = ?',
    [id],
  );
  return { id, uuid: linha!.uuid };
}

async function naLixeira(usuarioId = USUARIO, desde = AGORA) {
  const receita = await criar(usuarioId);
  await moverParaLixeira(db, usuarioId, receita.id, desde);
  return receita;
}

const pendentes = () =>
  db.getAllAsync('SELECT uuid, usuario_id, excluida_em FROM exclusoes_pendentes ORDER BY rowid');

const pendente = (uuid: string, usuarioId = USUARIO) => ({
  uuid,
  usuario_id: usuarioId,
  excluida_em: AGORA.toISOString(),
});

describe('uuid das receitas', () => {
  it('toda receita criada pelo usuário nasce com um, e cada uma com o seu', async () => {
    const [a, b] = [await criar(), await criar()];

    expect(a.uuid).toEqual(expect.any(String));
    expect(b.uuid).not.toBe(a.uuid);
  });

  it('as do catálogo ficam sem', async () => {
    await semearCatalogo(db);

    expect(
      await db.getFirstAsync('SELECT COUNT(*) AS total FROM recipes WHERE uuid IS NOT NULL'),
    ).toEqual({ total: 0 });
  });
});

describe('exclusões pendentes', () => {
  it('a exclusão definitiva anota o uuid, o dono e a hora', async () => {
    const { id, uuid } = await naLixeira();

    await excluirDefinitivamente(db, USUARIO, id, AGORA);

    expect(await pendentes()).toEqual([pendente(uuid)]);
  });

  it('esvaziar a lixeira anota só o que saiu da conta', async () => {
    const primeira = await naLixeira();
    const segunda = await naLixeira();
    await criar();
    await naLixeira(OUTRO);

    expect(await esvaziarLixeira(db, USUARIO, AGORA)).toBe(2);

    expect(await pendentes()).toEqual([pendente(primeira.uuid), pendente(segunda.uuid)]);
  });

  it('a limpeza automática anota as expiradas de todas as contas', async () => {
    const minha = await naLixeira(USUARIO, HA_MUITO);
    const doOutro = await naLixeira(OUTRO, HA_MUITO);
    await naLixeira(USUARIO, AGORA);

    expect(await limparLixeiraExpirada(db, AGORA)).toBe(2);

    expect(await pendentes()).toEqual([pendente(minha.uuid), pendente(doOutro.uuid, OUTRO)]);
  });

  it('receita sem uuid é apagada sem anotar nada', async () => {
    const { id } = await naLixeira();
    await db.runAsync('UPDATE recipes SET uuid = NULL WHERE id = ?', [id]);

    await excluirDefinitivamente(db, USUARIO, id, AGORA);

    expect(await pendentes()).toEqual([]);
    expect(await db.getFirstAsync('SELECT COUNT(*) AS total FROM recipes')).toEqual({ total: 0 });
  });

  it('mover para a lixeira e restaurar não anotam nada', async () => {
    const { id } = await naLixeira();

    await restaurarDaLixeira(db, USUARIO, id);

    expect(await pendentes()).toEqual([]);
  });

  it('se a exclusão falhar, a anotação também não fica', async () => {
    const { id } = await naLixeira();
    await db.execAsync(
      "CREATE TRIGGER falha BEFORE DELETE ON recipes BEGIN SELECT RAISE(ABORT, 'falhou'); END",
    );

    await expect(excluirDefinitivamente(db, USUARIO, id, AGORA)).rejects.toThrow('falhou');

    expect(await pendentes()).toEqual([]);
  });

  it('a atualização do catálogo, que apaga nativas, não anota nada', async () => {
    await semearCatalogo(db);
    await db.runAsync("UPDATE recipes SET slug = 'saiu-do-catalogo' WHERE id = 1");

    await semearCatalogo(db, { versao: 999 });

    expect(await pendentes()).toEqual([]);
  });

  it('apagar a conta não anota nada e leva junto o que ela tinha pendente', async () => {
    const conta = await criarUsuario(
      db,
      { nome: 'Fulana', email: 'fulana@exemplo.com', senhaHash: 'h', sal: 's' },
      HA_MUITO,
    );
    const apagada = await naLixeira(conta.id);
    await excluirDefinitivamente(db, conta.id, apagada.id, AGORA);
    await criar(conta.id);
    const deOutro = await naLixeira(OUTRO);
    await excluirDefinitivamente(db, OUTRO, deOutro.id, AGORA);

    await excluirUsuario(db, conta.id);

    expect(await pendentes()).toEqual([pendente(deOutro.uuid, OUTRO)]);
  });
});
