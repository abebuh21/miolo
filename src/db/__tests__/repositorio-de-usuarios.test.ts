/**
 * @jest-environment node
 */
import type { SQLiteDatabase } from 'expo-sqlite';

import { migrarBanco } from '../migrations';
import {
  contarDoUsuario,
  criarReceita,
  listarLixeira,
  listarReceitas,
  moverParaLixeira,
  obterReceita,
  salvarNativaEmMinhas,
} from '../recipes-repository';
import { CATALOGO, paraNovaReceita, semearCatalogo } from '../seed-catalogo';
import { bancoEmMemoria } from '../testing/banco-em-memoria';
import {
  atualizarPerfil,
  atualizarSenha,
  criarUsuario,
  excluirUsuario,
  obterUsuarioPorEmail,
  obterUsuarioPorId,
} from '../users-repository';

let db: SQLiteDatabase;

const ANA = { nome: 'Ana', email: 'Ana@Exemplo.com', senhaHash: 'hash-a', sal: 'sal-a' };
const BIA = { nome: 'Bia', email: 'bia@exemplo.com', senhaHash: 'hash-b', sal: 'sal-b' };
const receita = () => paraNovaReceita(CATALOGO[0]);

beforeEach(async () => {
  db = bancoEmMemoria();
  await migrarBanco(db);
  await semearCatalogo(db);
});

describe('contas', () => {
  it('guarda o e-mail em minúsculas e acha por qualquer caixa', async () => {
    const ana = await criarUsuario(db, ANA);

    expect(ana.email).toBe('ana@exemplo.com');
    expect((await obterUsuarioPorEmail(db, 'ANA@exemplo.COM'))?.id).toBe(ana.id);
  });

  it('não deixa criar duas contas com o mesmo e-mail', async () => {
    await criarUsuario(db, ANA);

    await expect(criarUsuario(db, { ...BIA, email: ' ana@exemplo.com ' })).rejects.toMatchObject({
      codigo: 'EMAIL_EM_USO',
    });
  });

  it('não devolve hash nem sal no usuário público', async () => {
    const ana = await criarUsuario(db, ANA);

    expect(ana).not.toHaveProperty('senhaHash');
    expect(ana).not.toHaveProperty('sal');
  });

  it('atualiza nome e foto, e a senha', async () => {
    const { id } = await criarUsuario(db, ANA);

    await atualizarPerfil(db, id, { nome: '  Ana Maria ', fotoUri: 'file:///foto.jpg' });
    await atualizarSenha(db, id, { senhaHash: 'novo', sal: 'novo-sal' });

    expect(await obterUsuarioPorId(db, id)).toMatchObject({
      nome: 'Ana Maria',
      fotoUri: 'file:///foto.jpg',
      senhaHash: 'novo',
      sal: 'novo-sal',
    });
  });
});

describe('dono das receitas', () => {
  it('a primeira conta adota as receitas criadas antes dela', async () => {
    const antiga = await criarReceita(db, 0, receita());
    await salvarNativaEmMinhas(db, 0, (await listarReceitas(db, 0, { aba: 'catalogo' }))[0].id);

    const ana = await criarUsuario(db, ANA);

    expect((await listarReceitas(db, ana.id, { aba: 'minhas' })).map((r) => r.id)).toEqual(
      expect.arrayContaining([antiga.id]),
    );
    expect(await listarReceitas(db, 0, { aba: 'minhas' })).toEqual([]);
  });

  it('a segunda conta não herda nada', async () => {
    await criarReceita(db, 0, receita());
    await criarUsuario(db, ANA);

    const bia = await criarUsuario(db, BIA);

    expect(await listarReceitas(db, bia.id, { aba: 'minhas' })).toEqual([]);
  });

  it('cada conta enxerga só as próprias receitas, lixeira e salvas', async () => {
    const ana = await criarUsuario(db, ANA);
    const bia = await criarUsuario(db, BIA);
    const deAna = await criarReceita(db, ana.id, receita());
    const [nativa] = await listarReceitas(db, ana.id, { aba: 'catalogo' });
    await salvarNativaEmMinhas(db, ana.id, nativa.id);

    expect(await obterReceita(db, bia.id, deAna.id)).toBeNull();
    expect(await listarReceitas(db, bia.id, { aba: 'minhas' })).toEqual([]);
    await expect(moverParaLixeira(db, bia.id, deAna.id, new Date())).rejects.toMatchObject({
      codigo: 'NAO_ENCONTRADA',
    });

    await moverParaLixeira(db, ana.id, deAna.id, new Date());
    expect(await listarLixeira(db, ana.id)).toHaveLength(1);
    expect(await listarLixeira(db, bia.id)).toEqual([]);
    expect(await contarDoUsuario(db, ana.id)).toEqual({ criadas: 0, salvas: 1, naLixeira: 1 });
    expect(await contarDoUsuario(db, bia.id)).toEqual({ criadas: 0, salvas: 0, naLixeira: 0 });
  });
});

describe('excluir a conta', () => {
  it('apaga a conta, as receitas dela, ingredientes, passos e salvas, e poupa as dos outros', async () => {
    const ana = await criarUsuario(db, ANA);
    const bia = await criarUsuario(db, BIA);
    const deAna = await criarReceita(db, ana.id, receita());
    const naLixeira = await criarReceita(db, ana.id, receita());
    await moverParaLixeira(db, ana.id, naLixeira.id, new Date());
    const deBia = await criarReceita(db, bia.id, receita());
    const [nativa] = await listarReceitas(db, ana.id, { aba: 'catalogo' });
    await salvarNativaEmMinhas(db, ana.id, nativa.id);

    await excluirUsuario(db, ana.id);

    expect(await obterUsuarioPorId(db, ana.id)).toBeNull();
    const sobras = await db.getAllAsync<{ id: number }>(
      "SELECT id FROM recipes WHERE origem = 'usuario'",
    );
    expect(sobras.map((r) => r.id)).toEqual([deBia.id]);
    expect(
      await db.getAllAsync('SELECT * FROM ingredients WHERE receita_id = ?', [deAna.id]),
    ).toEqual([]);
    expect(await db.getAllAsync('SELECT * FROM steps WHERE receita_id = ?', [deAna.id])).toEqual(
      [],
    );
    expect(
      await db.getAllAsync('SELECT * FROM receitas_salvas WHERE usuario_id = ?', [ana.id]),
    ).toEqual([]);
    expect(await obterUsuarioPorId(db, bia.id)).not.toBeNull();
  });
});
