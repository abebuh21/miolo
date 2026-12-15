/**
 * O que a sincronização lê e grava no banco. Cada escrita é uma transação na fila do banco e
 * confere se a conta ainda existe: a pessoa pode sair ou excluí-la no meio de um ciclo.
 * Nada daqui avisa edição local.
 */
import type { SQLiteDatabase } from 'expo-sqlite';

import { paraDocumento, type ReceitaSincronizavel } from '@/features/sync/documento';
import type { PessoaNaNuvem } from '@/features/sync/nuvem';

import { marcarSalvasAtualizadas, obterDataDasSalvas } from './data-das-salvas';
import { emTransacao } from './fila';
import { inserirItens, obterReceita } from './recipes-repository';
import { apagarMeta, chavesDeSincronizacao, gravarMeta, lerMeta } from './sync-meta';

const MAXIMO_DE_SALVAS = 200;

/** `uid` do Firebase ligado ao usuário local; `null` para visitante e conta local. */
export async function obterUidDaConta(
  db: SQLiteDatabase,
  usuarioId: number,
): Promise<string | null> {
  const linha = await db.getFirstAsync<{ firebase_uid: string | null }>(
    'SELECT firebase_uid FROM usuarios WHERE id = ?',
    [usuarioId],
  );
  return linha?.firebase_uid ?? null;
}

async function lerSincronizavel(
  db: SQLiteDatabase,
  usuarioId: number,
  id: number,
  uuid: string,
): Promise<ReceitaSincronizavel> {
  const receita = (await obterReceita(db, usuarioId, id))!;
  return {
    uuid,
    icone: receita.icone,
    criadaEm: receita.criadaEm,
    atualizadaEm: receita.atualizadaEm,
    excluidaEm: receita.excluidaEm,
    receita: {
      titulo: receita.titulo,
      categoria: receita.categoria,
      nivel: receita.nivel,
      tempoTotalMin: receita.tempoTotalMin,
      rendimentoQtd: receita.rendimentoQtd,
      rendimentoUnidade: receita.rendimentoUnidade,
      videoUrl: receita.videoUrl,
      ingredientes: receita.ingredientes.map(
        ({ nome, quantidade, unidade, escala, substituto }) => ({
          nome,
          quantidade,
          unidade,
          escala,
          substituto,
        }),
      ),
      passos: receita.passos.map(({ titulo, instrucao, duracaoSeg }) => ({
        titulo,
        instrucao,
        duracaoSeg,
      })),
    },
  };
}

/** Receitas da conta (lixeira junto) que mudaram desde a última confirmação. */
export async function listarReceitasSujas(
  db: SQLiteDatabase,
  usuarioId: number,
): Promise<ReceitaSincronizavel[]> {
  const linhas = await db.getAllAsync<{ id: number; uuid: string }>(
    `SELECT id, uuid FROM recipes
     WHERE origem = 'usuario' AND usuario_id = ? AND uuid IS NOT NULL
       AND atualizada_em <> COALESCE(enviada_em, '')
     ORDER BY id`,
    [usuarioId],
  );
  const sujas: ReceitaSincronizavel[] = [];
  for (const { id, uuid } of linhas) {
    sujas.push(await lerSincronizavel(db, usuarioId, id, uuid));
  }
  return sujas;
}

/** Se a receita mudou durante o envio, `atualizada_em` não bate e ela continua suja. */
export async function marcarEnviada(
  db: SQLiteDatabase,
  usuarioId: number,
  uuid: string,
  atualizadaEm: string,
): Promise<void> {
  await emTransacao(db, async () => {
    await db.runAsync(
      `UPDATE recipes SET enviada_em = ?
       WHERE uuid = ? AND usuario_id = ? AND atualizada_em = ?`,
      [atualizadaEm, uuid, usuarioId, atualizadaEm],
    );
  });
}

export type ResultadoDaAplicacao =
  /** Inserida ou substituída pela versão da nuvem. */
  | 'aplicada'
  /** O aparelho já tinha a mesma versão. */
  | 'igual'
  /** A versão local é mais nova, ou foi apagada de vez aqui: nada muda. */
  | 'mantida'
  /** O `uuid` é de outro dono neste aparelho, ou a conta não existe mais. */
  | 'recusada';

export async function aplicarReceitaBaixada(
  db: SQLiteDatabase,
  usuarioId: number,
  baixada: ReceitaSincronizavel,
): Promise<ResultadoDaAplicacao> {
  const { uuid, icone, criadaEm, atualizadaEm, excluidaEm, receita } = baixada;
  const conteudo = [
    receita.titulo,
    receita.categoria,
    icone,
    receita.nivel ?? null,
    receita.tempoTotalMin ?? null,
    receita.rendimentoQtd,
    receita.rendimentoUnidade,
    receita.videoUrl ?? null,
    criadaEm,
    atualizadaEm,
    excluidaEm,
  ];

  return emTransacao(db, async () => {
    if (!(await obterUidDaConta(db, usuarioId))) return 'recusada';

    // Apagada aqui e a marca ainda não subiu: baixá-la seria ressuscitá-la.
    const apagada = await db.getFirstAsync(
      'SELECT 1 AS sim FROM exclusoes_pendentes WHERE uuid = ? AND usuario_id = ?',
      [uuid, usuarioId],
    );
    if (apagada) return 'mantida';

    const local = await db.getFirstAsync<{
      id: number;
      usuario_id: number;
      atualizada_em: string;
      enviada_em: string | null;
    }>('SELECT id, usuario_id, atualizada_em, enviada_em FROM recipes WHERE uuid = ?', [uuid]);

    if (!local) {
      const { lastInsertRowId } = await db.runAsync(
        `INSERT INTO recipes (titulo, categoria, icone, nivel, tempo_total_min, rendimento_qtd,
           rendimento_unidade, video_url, criada_em, atualizada_em, excluida_em, salva_em,
           enviada_em, origem, usuario_id, uuid)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'usuario', ?, ?)`,
        [...conteudo, criadaEm, atualizadaEm, usuarioId, uuid],
      );
      await inserirItens(db, lastInsertRowId, receita);
      return 'aplicada';
    }
    if (local.usuario_id !== usuarioId) return 'recusada';

    const atual = await lerSincronizavel(db, usuarioId, local.id, uuid);
    if (JSON.stringify(paraDocumento(atual)) === JSON.stringify(paraDocumento(baixada))) {
      if (local.enviada_em !== atualizadaEm) {
        await db.runAsync('UPDATE recipes SET enviada_em = ? WHERE id = ?', [
          atualizadaEm,
          local.id,
        ]);
      }
      return 'igual';
    }

    if (atualizadaEm < local.atualizada_em) {
      // A nuvem ficou com uma versão mais velha (outro aparelho a regravou): subir de novo.
      await db.runAsync('UPDATE recipes SET enviada_em = NULL WHERE id = ?', [local.id]);
      return 'mantida';
    }

    await db.runAsync(
      `UPDATE recipes SET titulo = ?, categoria = ?, icone = ?, nivel = ?, tempo_total_min = ?,
         rendimento_qtd = ?, rendimento_unidade = ?, video_url = ?, criada_em = ?,
         atualizada_em = ?, excluida_em = ?, enviada_em = ?
       WHERE id = ?`,
      [...conteudo, atualizadaEm, local.id],
    );
    await db.runAsync('DELETE FROM ingredients WHERE receita_id = ?', [local.id]);
    await db.runAsync('DELETE FROM steps WHERE receita_id = ?', [local.id]);
    await inserirItens(db, local.id, receita);
    return 'aplicada';
  });
}

/** Marca de exclusão: apaga de vez sem anotar, para não devolver a marca. */
export async function apagarPorUuid(
  db: SQLiteDatabase,
  usuarioId: number,
  uuid: string,
): Promise<boolean> {
  return emTransacao(db, async () => {
    const { changes } = await db.runAsync(
      "DELETE FROM recipes WHERE uuid = ? AND usuario_id = ? AND origem = 'usuario'",
      [uuid, usuarioId],
    );
    return changes > 0;
  });
}

export type ExclusaoPendente = { uuid: string; excluidaEm: string };

export async function listarExclusoesPendentes(
  db: SQLiteDatabase,
  usuarioId: number,
): Promise<ExclusaoPendente[]> {
  return db.getAllAsync<ExclusaoPendente>(
    `SELECT uuid, excluida_em AS excluidaEm FROM exclusoes_pendentes
     WHERE usuario_id = ? ORDER BY uuid`,
    [usuarioId],
  );
}

export async function removerExclusaoConfirmada(
  db: SQLiteDatabase,
  usuarioId: number,
  { uuid, excluidaEm }: ExclusaoPendente,
): Promise<void> {
  await emTransacao(db, async () => {
    await db.runAsync(
      'DELETE FROM exclusoes_pendentes WHERE uuid = ? AND usuario_id = ? AND excluida_em = ?',
      [uuid, usuarioId, excluidaEm],
    );
  });
}

/**
 * A nuvem ficou incompleta (ou vai ficar): esquece o que já foi confirmado, para o próximo ciclo
 * baixar tudo e repor o que faltar.
 */
export async function reiniciarSincronizacao(
  db: SQLiteDatabase,
  usuarioId: number,
): Promise<void> {
  const chaves = chavesDeSincronizacao(usuarioId);
  await emTransacao(db, async () => {
    await apagarMeta(db, chaves.cursor);
    await apagarMeta(db, chaves.salvasEnviada);
    await apagarMeta(db, chaves.salvasDesconhecidas);
    await db.runAsync(
      "UPDATE recipes SET enviada_em = NULL WHERE usuario_id = ? AND origem = 'usuario'",
      [usuarioId],
    );
  });
}

export const obterCursor = (db: SQLiteDatabase, usuarioId: number) =>
  lerMeta(db, chavesDeSincronizacao(usuarioId).cursor);

export const obterUltimaSincronizacao = (db: SQLiteDatabase, usuarioId: number) =>
  lerMeta(db, chavesDeSincronizacao(usuarioId).ultima);

async function gravarDaConta(
  db: SQLiteDatabase,
  usuarioId: number,
  chave: string,
  valor: string,
): Promise<void> {
  await emTransacao(db, async () => {
    if (await obterUidDaConta(db, usuarioId)) await gravarMeta(db, chave, valor);
  });
}

export const gravarCursor = (db: SQLiteDatabase, usuarioId: number, cursor: string) =>
  gravarDaConta(db, usuarioId, chavesDeSincronizacao(usuarioId).cursor, cursor);

export const gravarUltimaSincronizacao = (db: SQLiteDatabase, usuarioId: number, data: Date) =>
  gravarDaConta(db, usuarioId, chavesDeSincronizacao(usuarioId).ultima, data.toISOString());

async function lerDesconhecidas(db: SQLiteDatabase, usuarioId: number): Promise<string[]> {
  const texto = await lerMeta(db, chavesDeSincronizacao(usuarioId).salvasDesconhecidas);
  return texto ? (JSON.parse(texto) as string[]) : [];
}

async function idsPorSlug(db: SQLiteDatabase): Promise<Map<string, number>> {
  const linhas = await db.getAllAsync<{ id: number; slug: string }>(
    "SELECT id, slug FROM recipes WHERE origem = 'nativa' AND slug IS NOT NULL",
  );
  return new Map(linhas.map(({ slug, id }) => [slug, id]));
}

const salvar = (db: SQLiteDatabase, usuarioId: number, receitaId: number, salvaEm: string) =>
  db.runAsync(
    `INSERT OR IGNORE INTO receitas_salvas (usuario_id, receita_id, salva_em) VALUES (?, ?, ?)`,
    [usuarioId, receitaId, salvaEm],
  );

/** Aplica a lista da nuvem se ela for igual ou mais nova. Devolve `true` se a tela mudou. */
export async function aplicarSalvasDaNuvem(
  db: SQLiteDatabase,
  usuarioId: number,
  { salvas, atualizadoEm }: PessoaNaNuvem,
): Promise<boolean> {
  const chaves = chavesDeSincronizacao(usuarioId);

  return emTransacao(db, async () => {
    if (!(await obterUidDaConta(db, usuarioId))) return false;
    const local = await obterDataDasSalvas(db, usuarioId);
    const enviada = await lerMeta(db, chaves.salvasEnviada);

    if (local !== null && atualizadoEm < local) {
      // A nuvem ficou com uma lista mais velha: enviar a daqui de novo.
      if (enviada === local) await apagarMeta(db, chaves.salvasEnviada);
      return false;
    }

    const catalogo = await idsPorSlug(db);
    const desconhecidas = salvas.filter((slug) => !catalogo.has(slug));

    if (local === atualizadoEm && enviada === atualizadoEm) {
      // Já aplicada. Só muda se uma atualização do app passou a conhecer algum slug.
      const antes = await lerDesconhecidas(db, usuarioId);
      let novas = 0;
      for (const slug of antes) {
        const id = catalogo.get(slug);
        if (id !== undefined) novas += (await salvar(db, usuarioId, id, atualizadoEm)).changes;
      }
      if (antes.some((slug) => catalogo.has(slug))) {
        await gravarMeta(db, chaves.salvasDesconhecidas, JSON.stringify(desconhecidas));
      }
      return novas > 0;
    }

    const ids = new Set(salvas.flatMap((slug) => catalogo.get(slug) ?? []));
    const atuais = await db.getAllAsync<{ receita_id: number }>(
      'SELECT receita_id FROM receitas_salvas WHERE usuario_id = ?',
      [usuarioId],
    );
    const mudou = atuais.length !== ids.size || atuais.some((a) => !ids.has(a.receita_id));
    if (mudou) {
      await db.runAsync('DELETE FROM receitas_salvas WHERE usuario_id = ?', [usuarioId]);
      for (const id of ids) await salvar(db, usuarioId, id, atualizadoEm);
    }

    await gravarMeta(db, chaves.salvasDesconhecidas, JSON.stringify(desconhecidas));
    await marcarSalvasAtualizadas(db, usuarioId, new Date(atualizadoEm));
    await gravarMeta(db, chaves.salvasEnviada, atualizadoEm);
    return mudou;
  });
}

/** O documento da pessoa a enviar, ou `null` se a nuvem já está em dia. */
export async function prepararEnvioDasSalvas(
  db: SQLiteDatabase,
  usuarioId: number,
  agora: Date,
): Promise<PessoaNaNuvem | null> {
  const chaves = chavesDeSincronizacao(usuarioId);

  return emTransacao(db, async () => {
    if (!(await obterUidDaConta(db, usuarioId))) return null;
    let data = await obterDataDasSalvas(db, usuarioId);
    const enviada = await lerMeta(db, chaves.salvasEnviada);
    if (data !== null && data === enviada) return null;

    const linhas = await db.getAllAsync<{ slug: string }>(
      `SELECT r.slug FROM receitas_salvas s JOIN recipes r ON r.id = s.receita_id
       WHERE s.usuario_id = ? AND r.origem = 'nativa' AND r.slug IS NOT NULL
       ORDER BY s.salva_em DESC, r.id DESC`,
      [usuarioId],
    );
    if (data === null) {
      if (linhas.length === 0) return null;
      // Salvas de antes de o app anotar a data: valem como mudança de agora.
      await marcarSalvasAtualizadas(db, usuarioId, agora);
      data = agora.toISOString();
    }
    const todas = new Set([...linhas.map((l) => l.slug), ...(await lerDesconhecidas(db, usuarioId))]);
    return { salvas: [...todas].slice(0, MAXIMO_DE_SALVAS), atualizadoEm: data };
  });
}

export const marcarSalvasEnviadas = (db: SQLiteDatabase, usuarioId: number, data: string) =>
  gravarDaConta(db, usuarioId, chavesDeSincronizacao(usuarioId).salvasEnviada, data);
