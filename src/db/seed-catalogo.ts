import type { SQLiteDatabase } from 'expo-sqlite';

import catalogo from '@/data/catalogo.json';
import type { Categoria, Nivel, NovaReceita, UnidadeIngrediente } from '@/features/recipes/types';
import { validarReceita } from '@/features/recipes/validation';

import { inserirReceita, substituirNativa } from './recipes-repository';

/** Suba este número a cada mudança em `src/data/catalogo.json`. */
export const CATALOGO_VERSAO = 3;

const CHAVE_DA_VERSAO = 'catalogo_versao';

/** Uma receita como está escrita em `catalogo.json`. */
export type ItemCatalogo = {
  id_catalogo: number;
  slug: string;
  titulo: string;
  categoria: Categoria;
  icone: string;
  origem: 'nativa';
  nivel: Nivel;
  tempo_total_min: number;
  rendimento_qtd: number;
  rendimento_unidade: string;
  video_url: string | null;
  ingredientes: {
    posicao: number;
    nome: string;
    quantidade: number | null;
    unidade: UnidadeIngrediente;
    escala: boolean;
    substituto: string | null;
  }[];
  passos: {
    posicao: number;
    titulo: string;
    instrucao: string;
    duracao_seg: number | null;
  }[];
};

export const CATALOGO = catalogo as ItemCatalogo[];

const porPosicao = (a: { posicao: number }, b: { posicao: number }) => a.posicao - b.posicao;

export function paraNovaReceita(item: ItemCatalogo): NovaReceita {
  return {
    titulo: item.titulo,
    categoria: item.categoria,
    nivel: item.nivel,
    tempoTotalMin: item.tempo_total_min,
    rendimentoQtd: item.rendimento_qtd,
    rendimentoUnidade: item.rendimento_unidade,
    videoUrl: item.video_url,
    ingredientes: [...item.ingredientes].sort(porPosicao).map((i) => ({
      nome: i.nome,
      quantidade: i.quantidade,
      unidade: i.unidade,
      escala: i.escala,
      substituto: i.substituto,
    })),
    passos: [...item.passos].sort(porPosicao).map((p) => ({
      titulo: p.titulo,
      instrucao: p.instrucao,
      duracaoSeg: p.duracao_seg,
    })),
  };
}

export function deveCarregarCatalogo(versaoGravada: string | null, versaoAtual: number): boolean {
  return versaoGravada !== String(versaoAtual);
}

type NativaGravada = { id: number; slug: string | null; titulo: string };

export type PlanoDoCatalogo = {
  inserir: ItemCatalogo[];
  atualizar: { id: number; item: ItemCatalogo }[];
  remover: number[];
};

/** Compara as nativas do banco com o catálogo e decide o que fazer com cada uma. */
export function planejarCatalogo(
  nativas: NativaGravada[],
  itens: ItemCatalogo[],
): PlanoDoCatalogo {
  const plano: PlanoDoCatalogo = { inserir: [], atualizar: [], remover: [] };
  const semDestino = new Set(nativas.map((n) => n.id));

  for (const item of itens) {
    // Nativas sem slug vêm do antigo seed de desenvolvimento: são reconhecidas pelo título.
    const gravada =
      nativas.find((n) => n.slug === item.slug) ??
      nativas.find((n) => n.slug === null && n.titulo === item.titulo && semDestino.has(n.id));

    if (gravada) {
      semDestino.delete(gravada.id);
      plano.atualizar.push({ id: gravada.id, item });
    } else {
      plano.inserir.push(item);
    }
  }

  plano.remover = [...semDestino];
  return plano;
}

export function validarCatalogo(itens: ItemCatalogo[]): void {
  const problemas = itens.flatMap((item) =>
    validarReceita(paraNovaReceita(item)).map((e) => `${item.slug} (${e.campo}): ${e.mensagem}`),
  );
  if (problemas.length > 0) {
    throw new Error(`Catálogo inválido, nada foi gravado:\n${problemas.join('\n')}`);
  }
}

/** Grava o catálogo no banco quando a versão dele muda. Receitas do usuário não são tocadas. */
export async function semearCatalogo(
  db: SQLiteDatabase,
  { itens = CATALOGO, versao = CATALOGO_VERSAO, agora = new Date() } = {},
): Promise<void> {
  const gravada = await db.getFirstAsync<{ valor: string }>(
    'SELECT valor FROM meta WHERE chave = ?',
    [CHAVE_DA_VERSAO],
  );
  if (!deveCarregarCatalogo(gravada?.valor ?? null, versao)) return;

  validarCatalogo(itens);

  await db.withTransactionAsync(async () => {
    const nativas = await db.getAllAsync<NativaGravada>(
      "SELECT id, slug, titulo FROM recipes WHERE origem = 'nativa'",
    );
    const { inserir, atualizar, remover } = planejarCatalogo(nativas, itens);

    // Ingredientes e passos saem junto (ON DELETE CASCADE).
    for (const id of remover) {
      await db.runAsync('DELETE FROM recipes WHERE id = ?', [id]);
    }
    for (const { id, item } of atualizar) {
      await substituirNativa(db, id, paraNovaReceita(item), {
        icone: item.icone,
        slug: item.slug,
        agora,
      });
    }
    for (const item of inserir) {
      await inserirReceita(db, paraNovaReceita(item), {
        origem: 'nativa',
        icone: item.icone,
        slug: item.slug,
        salvaEm: null,
        agora,
      });
    }

    await db.runAsync('INSERT OR REPLACE INTO meta (chave, valor) VALUES (?, ?)', [
      CHAVE_DA_VERSAO,
      String(versao),
    ]);
  });
}
