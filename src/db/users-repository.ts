import type { SQLiteDatabase } from 'expo-sqlite';

import { ErroDeDominio } from '@/features/recipes/errors';

export type Usuario = {
  id: number;
  nome: string;
  email: string;
  fotoUri: string | null;
  criadoEm: string;
};

/** Só o repositório e o serviço de conta enxergam o hash e o sal. */
export type UsuarioComSenha = Usuario & { senhaHash: string; sal: string };

type LinhaUsuario = {
  id: number;
  nome: string;
  email: string;
  senha_hash: string;
  sal: string;
  foto_uri: string | null;
  criado_em: string;
};

export type NovoUsuario = { nome: string; email: string; senhaHash: string; sal: string };

function paraUsuario(linha: LinhaUsuario): UsuarioComSenha {
  return {
    id: linha.id,
    nome: linha.nome,
    email: linha.email,
    fotoUri: linha.foto_uri,
    criadoEm: linha.criado_em,
    senhaHash: linha.senha_hash,
    sal: linha.sal,
  };
}

export function semSenha({ senhaHash: _h, sal: _s, ...usuario }: UsuarioComSenha): Usuario {
  return usuario;
}

export const normalizarEmail = (email: string) => email.trim().toLowerCase();

export async function obterUsuarioPorEmail(
  db: SQLiteDatabase,
  email: string,
): Promise<UsuarioComSenha | null> {
  const linha = await db.getFirstAsync<LinhaUsuario>('SELECT * FROM usuarios WHERE email = ?', [
    normalizarEmail(email),
  ]);
  return linha ? paraUsuario(linha) : null;
}

export async function obterUsuarioPorId(
  db: SQLiteDatabase,
  id: number,
): Promise<UsuarioComSenha | null> {
  const linha = await db.getFirstAsync<LinhaUsuario>('SELECT * FROM usuarios WHERE id = ?', [id]);
  return linha ? paraUsuario(linha) : null;
}

/**
 * Cria a conta. A primeira conta do aparelho adota as receitas que já existiam sem dono
 * (`usuario_id = 0`), para ninguém perder o que cadastrou antes de criar a conta.
 */
export async function criarUsuario(
  db: SQLiteDatabase,
  novo: NovoUsuario,
  agora: Date = new Date(),
): Promise<Usuario> {
  const email = normalizarEmail(novo.email);
  let id = 0;

  await db.withTransactionAsync(async () => {
    if (await obterUsuarioPorEmail(db, email)) {
      throw new ErroDeDominio('EMAIL_EM_USO', 'Já existe uma conta com esse e-mail.');
    }
    const existentes = await db.getFirstAsync<{ total: number }>(
      'SELECT COUNT(*) AS total FROM usuarios',
    );
    const primeira = (existentes?.total ?? 0) === 0;

    const resultado = await db.runAsync(
      `INSERT INTO usuarios (nome, email, senha_hash, sal, criado_em) VALUES (?, ?, ?, ?, ?)`,
      [novo.nome.trim(), email, novo.senhaHash, novo.sal, agora.toISOString()],
    );
    id = resultado.lastInsertRowId;

    if (primeira) {
      await db.runAsync(
        "UPDATE recipes SET usuario_id = ? WHERE usuario_id = 0 AND origem = 'usuario'",
        [id],
      );
      await db.runAsync('UPDATE receitas_salvas SET usuario_id = ? WHERE usuario_id = 0', [id]);
    }
  });

  return semSenha((await obterUsuarioPorId(db, id))!);
}

async function exigirUsuario(db: SQLiteDatabase, id: number): Promise<void> {
  if (!(await obterUsuarioPorId(db, id))) {
    throw new ErroDeDominio('USUARIO_NAO_ENCONTRADO', 'A conta não foi encontrada.');
  }
}

export async function atualizarPerfil(
  db: SQLiteDatabase,
  id: number,
  perfil: { nome: string; fotoUri: string | null },
): Promise<Usuario> {
  await exigirUsuario(db, id);
  await db.runAsync('UPDATE usuarios SET nome = ?, foto_uri = ? WHERE id = ?', [
    perfil.nome.trim(),
    perfil.fotoUri,
    id,
  ]);
  return semSenha((await obterUsuarioPorId(db, id))!);
}

export async function atualizarSenha(
  db: SQLiteDatabase,
  id: number,
  senha: { senhaHash: string; sal: string },
): Promise<void> {
  await exigirUsuario(db, id);
  await db.runAsync('UPDATE usuarios SET senha_hash = ?, sal = ? WHERE id = ?', [
    senha.senhaHash,
    senha.sal,
    id,
  ]);
}

/** Apaga a conta e tudo o que é dela: receitas (com itens e passos), lixeira e salvas. */
export async function excluirUsuario(db: SQLiteDatabase, id: number): Promise<void> {
  await db.withTransactionAsync(async () => {
    await exigirUsuario(db, id);
    await db.runAsync("DELETE FROM recipes WHERE usuario_id = ? AND origem = 'usuario'", [id]);
    await db.runAsync('DELETE FROM receitas_salvas WHERE usuario_id = ?', [id]);
    await db.runAsync('DELETE FROM exclusoes_pendentes WHERE usuario_id = ?', [id]);
    await db.runAsync('DELETE FROM usuarios WHERE id = ?', [id]);
  });
}
