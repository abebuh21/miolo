import { randomUUID } from 'expo-crypto';
import type { SQLiteDatabase } from 'expo-sqlite';

import { ErroDeDominio } from '@/features/recipes/errors';
import { normalizarTexto } from '@/features/recipes/search';
import { estaExpirada } from '@/features/recipes/trash';
import type {
  AtualizacaoReceita,
  Categoria,
  Nivel,
  NovaReceita,
  Origem,
  Receita,
  ResumoReceita,
  UnidadeIngrediente,
} from '@/features/recipes/types';
import { validarReceita } from '@/features/recipes/validation';

import { marcarSalvasAtualizadas } from './data-das-salvas';

type LinhaReceita = {
  id: number;
  titulo: string;
  categoria: Categoria;
  icone: string;
  origem: Origem;
  nivel: Nivel | null;
  tempo_total_min: number | null;
  rendimento_qtd: number;
  rendimento_unidade: string;
  video_url: string | null;
  salva_em: string | null;
  excluida_em: string | null;
  criada_em: string;
  atualizada_em: string;
};

type LinhaIngrediente = {
  id: number;
  posicao: number;
  nome: string;
  quantidade: number | null;
  unidade: UnidadeIngrediente;
  escala: number;
  substituto: string | null;
};

type LinhaPasso = {
  id: number;
  posicao: number;
  titulo: string;
  instrucao: string;
  duracao_seg: number | null;
};

export type FiltroDeReceitas = {
  aba: 'catalogo' | 'minhas';
  categoria?: Categoria;
  busca?: string;
};

function paraResumo(linha: LinhaReceita): ResumoReceita {
  return {
    id: linha.id,
    titulo: linha.titulo,
    categoria: linha.categoria,
    icone: linha.icone,
    origem: linha.origem,
    nivel: linha.nivel,
    tempoTotalMin: linha.tempo_total_min,
    rendimentoQtd: linha.rendimento_qtd,
    rendimentoUnidade: linha.rendimento_unidade,
    videoUrl: linha.video_url,
    salvaEm: linha.salva_em,
    excluidaEm: linha.excluida_em,
    criadaEm: linha.criada_em,
    atualizadaEm: linha.atualizada_em,
  };
}

const textoOuNulo = (texto: string | null | undefined) => texto?.trim() || null;

function exigirValida(entrada: NovaReceita): void {
  const erros = validarReceita(entrada);
  if (erros.length > 0) {
    throw new ErroDeDominio('VALIDACAO', erros.map((e) => e.mensagem).join('\n'), erros);
  }
}

const COLUNAS = `r.id, r.titulo, r.categoria, r.icone, r.origem, r.nivel, r.tempo_total_min,
  r.rendimento_qtd, r.rendimento_unidade, r.video_url,
  COALESCE(r.salva_em, s.salva_em) AS salva_em, r.excluida_em, r.criada_em, r.atualizada_em`;

/** `?` do JOIN: id do usuário. Quem usa passa o id antes dos parâmetros do WHERE. */
const ORIGEM_DAS_LINHAS =
  'recipes r LEFT JOIN receitas_salvas s ON s.receita_id = r.id AND s.usuario_id = ?';

/** Receitas do catálogo são de todos; as criadas pertencem a quem as criou. `?`: id do usuário. */
const VISIVEL = "(r.origem = 'nativa' OR r.usuario_id = ?)";

async function buscarLinha(
  db: SQLiteDatabase,
  usuarioId: number,
  id: number,
): Promise<LinhaReceita> {
  const linha = await db.getFirstAsync<LinhaReceita>(
    `SELECT ${COLUNAS} FROM ${ORIGEM_DAS_LINHAS} WHERE r.id = ? AND ${VISIVEL}`,
    [usuarioId, id, usuarioId],
  );
  if (!linha) {
    throw new ErroDeDominio(
      'NAO_ENCONTRADA',
      'A receita não foi encontrada. Ela pode ter sido apagada. Volte para a lista e tente de novo.',
    );
  }
  return linha;
}

/** RN04: só receitas do usuário podem ser editadas, excluídas ou restauradas. */
async function buscarDoUsuario(
  db: SQLiteDatabase,
  usuarioId: number,
  id: number,
): Promise<LinhaReceita> {
  const linha = await buscarLinha(db, usuarioId, id);
  if (linha.origem === 'nativa') {
    throw new ErroDeDominio(
      'RECEITA_NATIVA',
      'Receitas do catálogo não podem ser editadas nem excluídas. Você pode tirá-la de Minhas Receitas.',
    );
  }
  return linha;
}

async function buscarNativa(
  db: SQLiteDatabase,
  usuarioId: number,
  id: number,
): Promise<LinhaReceita> {
  const linha = await buscarLinha(db, usuarioId, id);
  if (linha.origem !== 'nativa') {
    throw new ErroDeDominio(
      'RECEITA_DO_USUARIO',
      'Receitas criadas por você ficam sempre em Minhas Receitas. Para tirá-la de lá, mova para a lixeira.',
    );
  }
  return linha;
}

function exigirNaLixeira(linha: LinhaReceita): void {
  if (!linha.excluida_em) {
    throw new ErroDeDominio(
      'FORA_DA_LIXEIRA',
      'A receita não está na lixeira. Mova-a para a lixeira antes.',
    );
  }
}

function exigirForaDaLixeira(linha: LinhaReceita): void {
  if (linha.excluida_em) {
    throw new ErroDeDominio('NA_LIXEIRA', 'A receita está na lixeira. Restaure-a antes.');
  }
}

async function inserirItens(
  db: SQLiteDatabase,
  receitaId: number,
  entrada: NovaReceita,
): Promise<void> {
  for (const [posicao, ingrediente] of entrada.ingredientes.entries()) {
    await db.runAsync(
      `INSERT INTO ingredients (receita_id, posicao, nome, quantidade, unidade, escala, substituto)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        receitaId,
        posicao,
        ingrediente.nome.trim(),
        ingrediente.quantidade,
        ingrediente.unidade,
        (ingrediente.escala ?? true) ? 1 : 0,
        textoOuNulo(ingrediente.substituto),
      ],
    );
  }

  for (const [posicao, passo] of entrada.passos.entries()) {
    await db.runAsync(
      `INSERT INTO steps (receita_id, posicao, titulo, instrucao, duracao_seg)
       VALUES (?, ?, ?, ?, ?)`,
      [receitaId, posicao, passo.titulo.trim(), passo.instrucao.trim(), passo.duracaoSeg ?? null],
    );
  }
}

/**
 * Valida e grava uma receita com seus itens, sem abrir transação: quem chama abre.
 * A interface deve usar `criarReceita`; esta função existe também para o catálogo.
 */
export async function inserirReceita(
  db: SQLiteDatabase,
  entrada: NovaReceita,
  dados: {
    origem: Origem;
    icone: string;
    slug?: string;
    salvaEm: string | null;
    agora: Date;
    usuarioId?: number;
  },
): Promise<number> {
  exigirValida(entrada);
  const agora = dados.agora.toISOString();

  const { lastInsertRowId } = await db.runAsync(
    `INSERT INTO recipes (titulo, categoria, icone, origem, slug, nivel, tempo_total_min,
       rendimento_qtd, rendimento_unidade, video_url, salva_em, usuario_id, criada_em,
       atualizada_em, uuid)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      entrada.titulo.trim(),
      entrada.categoria,
      dados.icone,
      dados.origem,
      dados.slug ?? null,
      entrada.nivel ?? null,
      entrada.tempoTotalMin ?? null,
      entrada.rendimentoQtd,
      entrada.rendimentoUnidade.trim(),
      textoOuNulo(entrada.videoUrl),
      dados.salvaEm,
      dados.usuarioId ?? 0,
      agora,
      agora,
      // O catálogo vem no app e não sobe para a nuvem: não precisa de `uuid`.
      dados.origem === 'usuario' ? randomUUID() : null,
    ],
  );

  await inserirItens(db, lastInsertRowId, entrada);
  return lastInsertRowId;
}

/**
 * Troca o conteúdo de uma receita do catálogo por uma versão nova, sem mexer em `salva_em`.
 * Só o carregamento do catálogo usa; como `inserirReceita`, não abre transação.
 */
export async function substituirNativa(
  db: SQLiteDatabase,
  id: number,
  entrada: NovaReceita,
  dados: { icone: string; slug: string; agora: Date },
): Promise<void> {
  exigirValida(entrada);

  await db.runAsync(
    `UPDATE recipes SET titulo = ?, categoria = ?, icone = ?, slug = ?, nivel = ?,
       tempo_total_min = ?, rendimento_qtd = ?, rendimento_unidade = ?, video_url = ?,
       atualizada_em = ?
     WHERE id = ? AND origem = 'nativa'`,
    [
      entrada.titulo.trim(),
      entrada.categoria,
      dados.icone,
      dados.slug,
      entrada.nivel ?? null,
      entrada.tempoTotalMin ?? null,
      entrada.rendimentoQtd,
      entrada.rendimentoUnidade.trim(),
      textoOuNulo(entrada.videoUrl),
      dados.agora.toISOString(),
      id,
    ],
  );

  await db.runAsync('DELETE FROM ingredients WHERE receita_id = ?', [id]);
  await db.runAsync('DELETE FROM steps WHERE receita_id = ?', [id]);
  await inserirItens(db, id, entrada);
}

export async function obterReceita(
  db: SQLiteDatabase,
  usuarioId: number,
  id: number,
): Promise<Receita | null> {
  const linha = await db.getFirstAsync<LinhaReceita>(
    `SELECT ${COLUNAS} FROM ${ORIGEM_DAS_LINHAS} WHERE r.id = ? AND ${VISIVEL}`,
    [usuarioId, id, usuarioId],
  );
  if (!linha) return null;

  const ingredientes = await db.getAllAsync<LinhaIngrediente>(
    'SELECT * FROM ingredients WHERE receita_id = ? ORDER BY posicao',
    [id],
  );
  const passos = await db.getAllAsync<LinhaPasso>(
    'SELECT * FROM steps WHERE receita_id = ? ORDER BY posicao',
    [id],
  );

  return {
    ...paraResumo(linha),
    ingredientes: ingredientes.map((i) => ({
      id: i.id,
      posicao: i.posicao,
      nome: i.nome,
      quantidade: i.quantidade,
      unidade: i.unidade,
      escala: i.escala === 1,
      substituto: i.substituto,
    })),
    passos: passos.map((p) => ({
      id: p.id,
      posicao: p.posicao,
      titulo: p.titulo,
      instrucao: p.instrucao,
      duracaoSeg: p.duracao_seg,
    })),
  };
}

/** RN06: o ícone de uma receita do usuário é o da categoria escolhida. */
export async function criarReceita(
  db: SQLiteDatabase,
  usuarioId: number,
  entrada: NovaReceita,
  agora: Date = new Date(),
): Promise<Receita> {
  let id = 0;
  await db.withTransactionAsync(async () => {
    id = await inserirReceita(db, entrada, {
      origem: 'usuario',
      icone: entrada.categoria,
      salvaEm: agora.toISOString(),
      agora,
      usuarioId,
    });
  });
  return (await obterReceita(db, usuarioId, id))!;
}

const SALVA_EM = 'COALESCE(r.salva_em, s.salva_em)';

/**
 * Catálogo: nativas, em ordem alfabética. Minhas: salvas mais recentes primeiro.
 * A busca é filtrada em JS porque o SQLite não ignora acentos, e o volume local é pequeno.
 */
export async function listarReceitas(
  db: SQLiteDatabase,
  usuarioId: number,
  { aba, categoria, busca }: FiltroDeReceitas,
): Promise<ResumoReceita[]> {
  const condicoes = ['r.excluida_em IS NULL', VISIVEL];
  const parametros: (string | number)[] = [usuarioId, usuarioId];

  condicoes.push(aba === 'catalogo' ? "r.origem = 'nativa'" : `${SALVA_EM} IS NOT NULL`);
  if (categoria) {
    condicoes.push('r.categoria = ?');
    parametros.push(categoria);
  }

  const linhas = await db.getAllAsync<LinhaReceita>(
    `SELECT ${COLUNAS} FROM ${ORIGEM_DAS_LINHAS} WHERE ${condicoes.join(' AND ')}
     ORDER BY ${aba === 'catalogo' ? 'r.titulo' : `${SALVA_EM} DESC, r.id DESC`}`,
    parametros,
  );

  const termo = normalizarTexto(busca ?? '');
  return linhas.filter((l) => normalizarTexto(l.titulo).includes(termo)).map(paraResumo);
}

export async function contarMinhasReceitas(db: SQLiteDatabase, usuarioId: number): Promise<number> {
  const linha = await db.getFirstAsync<{ total: number }>(
    `SELECT COUNT(*) AS total FROM ${ORIGEM_DAS_LINHAS}
     WHERE ${SALVA_EM} IS NOT NULL AND r.excluida_em IS NULL AND ${VISIVEL}`,
    [usuarioId, usuarioId],
  );
  return linha?.total ?? 0;
}

export type ContagemDoUsuario = { criadas: number; salvas: number; naLixeira: number };

/** Números do perfil: criadas por você, salvas do catálogo e itens na lixeira. */
export async function contarDoUsuario(
  db: SQLiteDatabase,
  usuarioId: number,
): Promise<ContagemDoUsuario> {
  const linha = await db.getFirstAsync<ContagemDoUsuario>(
    `SELECT
       (SELECT COUNT(*) FROM recipes
         WHERE origem = 'usuario' AND usuario_id = ? AND excluida_em IS NULL) AS criadas,
       (SELECT COUNT(*) FROM receitas_salvas s JOIN recipes r ON r.id = s.receita_id
         WHERE s.usuario_id = ? AND r.origem = 'nativa') AS salvas,
       (SELECT COUNT(*) FROM recipes
         WHERE origem = 'usuario' AND usuario_id = ? AND excluida_em IS NOT NULL) AS naLixeira`,
    [usuarioId, usuarioId, usuarioId],
  );
  return linha ?? { criadas: 0, salvas: 0, naLixeira: 0 };
}

export async function atualizarReceita(
  db: SQLiteDatabase,
  usuarioId: number,
  id: number,
  entrada: AtualizacaoReceita,
  agora: Date = new Date(),
): Promise<Receita> {
  await db.withTransactionAsync(async () => {
    exigirForaDaLixeira(await buscarDoUsuario(db, usuarioId, id));
    exigirValida(entrada);

    await db.runAsync(
      `UPDATE recipes SET titulo = ?, categoria = ?, icone = ?, nivel = ?, tempo_total_min = ?,
         rendimento_qtd = ?, rendimento_unidade = ?, video_url = ?, atualizada_em = ?
       WHERE id = ?`,
      [
        entrada.titulo.trim(),
        entrada.categoria,
        entrada.categoria,
        entrada.nivel ?? null,
        entrada.tempoTotalMin ?? null,
        entrada.rendimentoQtd,
        entrada.rendimentoUnidade.trim(),
        textoOuNulo(entrada.videoUrl),
        agora.toISOString(),
        id,
      ],
    );

    await db.runAsync('DELETE FROM ingredients WHERE receita_id = ?', [id]);
    await db.runAsync('DELETE FROM steps WHERE receita_id = ?', [id]);
    await inserirItens(db, id, entrada);
  });
  return (await obterReceita(db, usuarioId, id))!;
}

let filaDasSalvas: Promise<unknown> = Promise.resolve();

/**
 * Uma mudança nas salvas por vez: o expo-sqlite não aceita duas transações ao mesmo tempo, e
 * a pessoa pode tocar em dois marcadores em seguida.
 */
function mudarSalvas(db: SQLiteDatabase, mudanca: () => Promise<void>): Promise<void> {
  const vez = filaDasSalvas.then(() => db.withTransactionAsync(mudanca));
  filaDasSalvas = vez.catch(() => {});
  return vez;
}

/**
 * RF05. Salvar de novo mantém a data original. Não altera o conteúdo da receita.
 * `salvaEm` é a posição na lista (o "Desfazer" passa a data antiga); `agora`, quando a lista mudou.
 */
export async function salvarNativaEmMinhas(
  db: SQLiteDatabase,
  usuarioId: number,
  id: number,
  salvaEm: Date = new Date(),
  agora: Date = new Date(),
): Promise<void> {
  await mudarSalvas(db, async () => {
    await buscarNativa(db, usuarioId, id);
    const { changes } = await db.runAsync(
      `INSERT INTO receitas_salvas (usuario_id, receita_id, salva_em) VALUES (?, ?, ?)
       ON CONFLICT (usuario_id, receita_id) DO NOTHING`,
      [usuarioId, id, salvaEm.toISOString()],
    );
    if (changes > 0) await marcarSalvasAtualizadas(db, usuarioId, agora);
  });
}

/** RN05: remover uma nativa de Minhas Receitas não a tira do catálogo. */
export async function removerDeMinhas(
  db: SQLiteDatabase,
  usuarioId: number,
  id: number,
  agora: Date = new Date(),
): Promise<void> {
  await mudarSalvas(db, async () => {
    await buscarNativa(db, usuarioId, id);
    const { changes } = await db.runAsync(
      'DELETE FROM receitas_salvas WHERE usuario_id = ? AND receita_id = ?',
      [usuarioId, id],
    );
    if (changes > 0) await marcarSalvasAtualizadas(db, usuarioId, agora);
  });
}

/** `atualizada_em` muda junto, para a sincronização perceber. O prazo conta por `excluida_em`. */
export async function moverParaLixeira(
  db: SQLiteDatabase,
  usuarioId: number,
  id: number,
  agora: Date,
): Promise<void> {
  // Rejeitar quem já está na lixeira impede que o prazo de 30 dias recomece.
  exigirForaDaLixeira(await buscarDoUsuario(db, usuarioId, id));
  await db.runAsync('UPDATE recipes SET excluida_em = ?, atualizada_em = ? WHERE id = ?', [
    agora.toISOString(),
    agora.toISOString(),
    id,
  ]);
}

export async function restaurarDaLixeira(
  db: SQLiteDatabase,
  usuarioId: number,
  id: number,
  agora: Date = new Date(),
): Promise<void> {
  exigirNaLixeira(await buscarDoUsuario(db, usuarioId, id));
  await db.runAsync('UPDATE recipes SET excluida_em = NULL, atualizada_em = ? WHERE id = ?', [
    agora.toISOString(),
    id,
  ]);
}

export async function listarLixeira(
  db: SQLiteDatabase,
  usuarioId: number,
): Promise<ResumoReceita[]> {
  const linhas = await db.getAllAsync<LinhaReceita>(
    `SELECT ${COLUNAS} FROM ${ORIGEM_DAS_LINHAS}
     WHERE r.excluida_em IS NOT NULL AND r.origem = 'usuario' AND r.usuario_id = ?
     ORDER BY r.excluida_em DESC, r.id DESC`,
    [usuarioId, usuarioId],
  );
  return linhas.map(paraResumo);
}

/**
 * Apaga de vez as receitas do usuário que casam com `condicao` e anota o `uuid` de cada uma em
 * `exclusoes_pendentes`, para a sincronização avisar a nuvem. Não abre transação: quem chama
 * abre, para as duas coisas valerem juntas. `condicao` é sempre um texto fixo deste arquivo.
 */
async function apagarDeVez(
  db: SQLiteDatabase,
  condicao: string,
  parametros: number[],
  agora: Date,
): Promise<number> {
  const filtro = `origem = 'usuario' AND ${condicao}`;
  await db.runAsync(
    `INSERT OR REPLACE INTO exclusoes_pendentes (uuid, usuario_id, excluida_em)
       SELECT uuid, usuario_id, ? FROM recipes WHERE ${filtro} AND uuid IS NOT NULL`,
    [agora.toISOString(), ...parametros],
  );
  // Ingredientes e passos saem junto (ON DELETE CASCADE).
  const { changes } = await db.runAsync(`DELETE FROM recipes WHERE ${filtro}`, parametros);
  return changes;
}

/** RN05: irreversível, e só para o que já está na lixeira. */
export async function excluirDefinitivamente(
  db: SQLiteDatabase,
  usuarioId: number,
  id: number,
  agora: Date = new Date(),
): Promise<void> {
  await db.withTransactionAsync(async () => {
    exigirNaLixeira(await buscarDoUsuario(db, usuarioId, id));
    await apagarDeVez(db, 'id = ?', [id], agora);
  });
}

export async function esvaziarLixeira(
  db: SQLiteDatabase,
  usuarioId: number,
  agora: Date = new Date(),
): Promise<number> {
  let apagadas = 0;
  await db.withTransactionAsync(async () => {
    apagadas = await apagarDeVez(
      db,
      'excluida_em IS NOT NULL AND usuario_id = ?',
      [usuarioId],
      agora,
    );
  });
  return apagadas;
}

/** RF18: apaga, de todas as contas, o que passou do prazo; devolve quantas receitas saíram. */
export async function limparLixeiraExpirada(db: SQLiteDatabase, agora: Date): Promise<number> {
  let apagadas = 0;
  await db.withTransactionAsync(async () => {
    const naLixeira = await db.getAllAsync<{ id: number; excluida_em: string }>(
      "SELECT id, excluida_em FROM recipes WHERE excluida_em IS NOT NULL AND origem = 'usuario'",
    );
    for (const receita of naLixeira) {
      if (estaExpirada(receita.excluida_em, agora)) {
        apagadas += await apagarDeVez(db, 'id = ?', [receita.id], agora);
      }
    }
  });
  return apagadas;
}
