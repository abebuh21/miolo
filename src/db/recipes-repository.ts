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

async function buscarLinha(db: SQLiteDatabase, id: number): Promise<LinhaReceita> {
  const linha = await db.getFirstAsync<LinhaReceita>('SELECT * FROM recipes WHERE id = ?', [id]);
  if (!linha) {
    throw new ErroDeDominio(
      'NAO_ENCONTRADA',
      'A receita não foi encontrada. Ela pode ter sido apagada. Volte para a lista e tente de novo.',
    );
  }
  return linha;
}

/** RN04: só receitas do usuário podem ser editadas, excluídas ou restauradas. */
async function buscarDoUsuario(db: SQLiteDatabase, id: number): Promise<LinhaReceita> {
  const linha = await buscarLinha(db, id);
  if (linha.origem === 'nativa') {
    throw new ErroDeDominio(
      'RECEITA_NATIVA',
      'Receitas do catálogo não podem ser editadas nem excluídas. Você pode tirá-la de Minhas Receitas.',
    );
  }
  return linha;
}

async function buscarNativa(db: SQLiteDatabase, id: number): Promise<LinhaReceita> {
  const linha = await buscarLinha(db, id);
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
  dados: { origem: Origem; icone: string; slug?: string; salvaEm: string | null; agora: Date },
): Promise<number> {
  exigirValida(entrada);
  const agora = dados.agora.toISOString();

  const { lastInsertRowId } = await db.runAsync(
    `INSERT INTO recipes (titulo, categoria, icone, origem, slug, nivel, tempo_total_min,
       rendimento_qtd, rendimento_unidade, video_url, salva_em, criada_em, atualizada_em)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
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
      agora,
      agora,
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

export async function obterReceita(db: SQLiteDatabase, id: number): Promise<Receita | null> {
  const linha = await db.getFirstAsync<LinhaReceita>('SELECT * FROM recipes WHERE id = ?', [id]);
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
    });
  });
  return (await obterReceita(db, id))!;
}

/**
 * Catálogo: nativas, em ordem alfabética. Minhas: salvas mais recentes primeiro.
 * A busca é filtrada em JS porque o SQLite não ignora acentos, e o volume local é pequeno.
 */
export async function listarReceitas(
  db: SQLiteDatabase,
  { aba, categoria, busca }: FiltroDeReceitas,
): Promise<ResumoReceita[]> {
  const condicoes = ['excluida_em IS NULL'];
  const parametros: string[] = [];

  condicoes.push(aba === 'catalogo' ? "origem = 'nativa'" : 'salva_em IS NOT NULL');
  if (categoria) {
    condicoes.push('categoria = ?');
    parametros.push(categoria);
  }

  const linhas = await db.getAllAsync<LinhaReceita>(
    `SELECT * FROM recipes WHERE ${condicoes.join(' AND ')}
     ORDER BY ${aba === 'catalogo' ? 'titulo' : 'salva_em DESC, id DESC'}`,
    parametros,
  );

  const termo = normalizarTexto(busca ?? '');
  return linhas.filter((l) => normalizarTexto(l.titulo).includes(termo)).map(paraResumo);
}

export async function contarMinhasReceitas(db: SQLiteDatabase): Promise<number> {
  const linha = await db.getFirstAsync<{ total: number }>(
    'SELECT COUNT(*) AS total FROM recipes WHERE salva_em IS NOT NULL AND excluida_em IS NULL',
  );
  return linha?.total ?? 0;
}

export async function atualizarReceita(
  db: SQLiteDatabase,
  id: number,
  entrada: AtualizacaoReceita,
  agora: Date = new Date(),
): Promise<Receita> {
  await db.withTransactionAsync(async () => {
    exigirForaDaLixeira(await buscarDoUsuario(db, id));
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
  return (await obterReceita(db, id))!;
}

/** RF05. Salvar de novo mantém a data original. Não altera o conteúdo da receita. */
export async function salvarNativaEmMinhas(
  db: SQLiteDatabase,
  id: number,
  agora: Date = new Date(),
): Promise<void> {
  await buscarNativa(db, id);
  await db.runAsync('UPDATE recipes SET salva_em = COALESCE(salva_em, ?) WHERE id = ?', [
    agora.toISOString(),
    id,
  ]);
}

/** RN05: remover uma nativa de Minhas Receitas não a tira do catálogo. */
export async function removerDeMinhas(db: SQLiteDatabase, id: number): Promise<void> {
  await buscarNativa(db, id);
  await db.runAsync('UPDATE recipes SET salva_em = NULL WHERE id = ?', [id]);
}

export async function moverParaLixeira(
  db: SQLiteDatabase,
  id: number,
  agora: Date,
): Promise<void> {
  // Rejeitar quem já está na lixeira impede que o prazo de 30 dias recomece.
  exigirForaDaLixeira(await buscarDoUsuario(db, id));
  await db.runAsync('UPDATE recipes SET excluida_em = ? WHERE id = ?', [agora.toISOString(), id]);
}

export async function restaurarDaLixeira(db: SQLiteDatabase, id: number): Promise<void> {
  exigirNaLixeira(await buscarDoUsuario(db, id));
  await db.runAsync('UPDATE recipes SET excluida_em = NULL WHERE id = ?', [id]);
}

export async function listarLixeira(db: SQLiteDatabase): Promise<ResumoReceita[]> {
  const linhas = await db.getAllAsync<LinhaReceita>(
    'SELECT * FROM recipes WHERE excluida_em IS NOT NULL ORDER BY excluida_em DESC, id DESC',
  );
  return linhas.map(paraResumo);
}

/** RN05: irreversível, e só para o que já está na lixeira. */
export async function excluirDefinitivamente(db: SQLiteDatabase, id: number): Promise<void> {
  exigirNaLixeira(await buscarDoUsuario(db, id));
  // Ingredientes e passos saem junto (ON DELETE CASCADE).
  await db.runAsync('DELETE FROM recipes WHERE id = ?', [id]);
}

export async function esvaziarLixeira(db: SQLiteDatabase): Promise<number> {
  const { changes } = await db.runAsync(
    "DELETE FROM recipes WHERE excluida_em IS NOT NULL AND origem = 'usuario'",
  );
  return changes;
}

/** RF18: apaga o que passou do prazo e devolve quantas receitas saíram. */
export async function limparLixeiraExpirada(db: SQLiteDatabase, agora: Date): Promise<number> {
  let apagadas = 0;
  await db.withTransactionAsync(async () => {
    const naLixeira = await listarLixeira(db);
    for (const receita of naLixeira) {
      if (receita.origem === 'usuario' && estaExpirada(receita.excluidaEm!, agora)) {
        await db.runAsync('DELETE FROM recipes WHERE id = ?', [receita.id]);
        apagadas++;
      }
    }
  });
  return apagadas;
}
