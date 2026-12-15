/**
 * Um ciclo de sincronização: baixar (receitas, marcas e salvas) e depois subir. Sem timers,
 * `AppState` nem Firebase: tudo vem de fora (quando rodar está em `agendador.ts`).
 */
import type { SQLiteDatabase } from 'expo-sqlite';

import {
  apagarPorUuid,
  aplicarReceitaBaixada,
  aplicarSalvasDaNuvem,
  gravarCursor,
  gravarUltimaSincronizacao,
  listarExclusoesPendentes,
  listarReceitasSujas,
  marcarEnviada,
  marcarSalvasEnviadas,
  obterCursor,
  obterUidDaConta,
  prepararEnvioDasSalvas,
  removerExclusaoConfirmada,
  type ExclusaoPendente,
} from '@/db/sync-repository';
import { receitaCabeNaNuvem } from '@/features/recipes/limites';
import { avisarMudancaDeReceitas } from '@/features/recipes/recipes-changes';
import { registrarAviso } from '@/lib/log';

import { ehDataIso, lerDocumento, paraDocumento, type ReceitaSincronizavel } from './documento';
import {
  OPERACOES_POR_LOTE,
  type ArmazenamentoNaNuvem,
  type Gravacao,
  type PessoaNaNuvem,
} from './nuvem';

/** O Firestore recusa pedidos acima de 10 MiB; a folga cobre texto com acento. */
const CARACTERES_POR_LOTE = 3_000_000;

export type ResumoDaSincronizacao = {
  /** Receitas inseridas ou atualizadas no aparelho. */
  baixadas: number;
  /** Receitas e marcas confirmadas na nuvem. */
  enviadas: number;
  /** Receitas apagadas do aparelho por uma marca. */
  apagadas: number;
  /** Documentos da nuvem recusados. */
  ignoradas: number;
  /** Receitas que só ficam no aparelho por passarem dos limites. */
  foraDoLimite: number;
};

export type OpcoesDaSincronizacao = {
  db: SQLiteDatabase;
  nuvem: ArmazenamentoNaNuvem;
  usuarioLocal: number;
  agora?: () => Date;
  /** `true` interrompe o ciclo (saiu da conta). */
  cancelado?: () => boolean;
};

class Cancelada extends Error {}

type Item = Gravacao & { confirmar: () => Promise<void> };

function emLotes(itens: Item[]): Item[][] {
  const lotes: Item[][] = [];
  let lote: Item[] = [];
  let tamanho = 0;
  for (const item of itens) {
    const caracteres = JSON.stringify(item.documento).length;
    const cheio = lote.length === OPERACOES_POR_LOTE || tamanho + caracteres > CARACTERES_POR_LOTE;
    if (cheio && lote.length) {
      lotes.push(lote);
      lote = [];
      tamanho = 0;
    }
    lote.push(item);
    tamanho += caracteres;
  }
  if (lote.length) lotes.push(lote);
  return lotes;
}

function lerPessoa(dados: Record<string, unknown>): PessoaNaNuvem | null {
  const { salvas, atualizadoEm } = dados;
  if (!Array.isArray(salvas) || !salvas.every((s) => typeof s === 'string')) return null;
  return ehDataIso(atualizadoEm) ? { salvas, atualizadoEm } : null;
}

const ciclos = new WeakMap<SQLiteDatabase, Promise<unknown>>();
const pausadas = new WeakMap<SQLiteDatabase, Set<number>>();

const estaPausada = (db: SQLiteDatabase, usuarioId: number) =>
  pausadas.get(db)?.has(usuarioId) ?? false;

/**
 * Nenhum ciclo da conta começa até retomar, e o que está rodando é cancelado. Só termina depois
 * de ele sair, para nada ser gravado na nuvem em seguida.
 */
export async function pausarSincronizacao(db: SQLiteDatabase, usuarioId: number): Promise<void> {
  pausadas.set(db, (pausadas.get(db) ?? new Set()).add(usuarioId));
  await ciclos.get(db);
}

export function retomarSincronizacao(db: SQLiteDatabase, usuarioId: number): void {
  pausadas.get(db)?.delete(usuarioId);
}

/**
 * `null`: não há conta da nuvem logada para este usuário, ou o ciclo foi cancelado. Um ciclo por
 * vez em cada banco: o de uma conta que acabou de sair pode ainda estar esperando a rede.
 */
export function sincronizar(opcoes: OpcoesDaSincronizacao): Promise<ResumoDaSincronizacao | null> {
  const vez = (ciclos.get(opcoes.db) ?? Promise.resolve()).then(() => executarCiclo(opcoes));
  ciclos.set(
    opcoes.db,
    vez.catch(() => {}),
  );
  return vez;
}

async function executarCiclo({
  db,
  nuvem,
  usuarioLocal,
  agora = () => new Date(),
  cancelado = () => false,
}: OpcoesDaSincronizacao): Promise<ResumoDaSincronizacao | null> {
  if (usuarioLocal <= 0 || estaPausada(db, usuarioLocal)) return null;
  const uid = await obterUidDaConta(db, usuarioLocal);
  if (!uid || (await nuvem.uidLogado()) !== uid) return null;

  const resumo = { baixadas: 0, enviadas: 0, apagadas: 0, ignoradas: 0, foraDoLimite: 0 };
  const recusas = new Map<string, number>();
  const recusar = (motivo: string) => {
    recusas.set(motivo, (recusas.get(motivo) ?? 0) + 1);
    resumo.ignoradas += 1;
  };
  const seguir = () => {
    if (cancelado() || estaPausada(db, usuarioLocal)) throw new Cancelada();
  };
  let mudou = false;

  async function baixarReceitas() {
    const desde = await obterCursor(db, usuarioLocal);
    let maior = desde;
    let proxima: unknown = null;
    do {
      seguir();
      const pagina = await nuvem.lerReceitas(uid!, desde, proxima);
      for (const documento of pagina.documentos) {
        seguir();
        const lido = lerDocumento(documento);
        if (lido.tipo === 'marca') {
          if (await apagarPorUuid(db, usuarioLocal, lido.uuid)) {
            resumo.apagadas += 1;
            mudou = true;
          }
        } else if (lido.tipo === 'receita') {
          const resultado = await aplicarReceitaBaixada(db, usuarioLocal, lido.receita);
          if (resultado === 'aplicada') {
            resumo.baixadas += 1;
            mudou = true;
          } else if (resultado === 'recusada') recusar('dono');
        } else recusar(lido.motivo);

        const horario = documento.servidorAtualizadoEm;
        if (horario && (!maior || horario > maior)) maior = horario;
      }
      // Só depois de a página inteira entrar: uma falha no meio a traz de novo.
      if (maior && maior !== desde) await gravarCursor(db, usuarioLocal, maior);
      proxima = pagina.proxima;
    } while (proxima);
  }

  async function baixarSalvas() {
    seguir();
    const dados = await nuvem.lerPessoa(uid!);
    if (!dados) return;
    const pessoa = lerPessoa(dados);
    if (!pessoa) return recusar('pessoa');
    if (await aplicarSalvasDaNuvem(db, usuarioLocal, pessoa)) mudou = true;
  }

  function itemDaReceita(receita: ReceitaSincronizavel): Item {
    return {
      uuid: receita.uuid,
      documento: paraDocumento(receita),
      confirmar: () => marcarEnviada(db, usuarioLocal, receita.uuid, receita.atualizadaEm),
    };
  }

  function itemDaMarca(exclusao: ExclusaoPendente): Item {
    return {
      uuid: exclusao.uuid,
      documento: { uuid: exclusao.uuid, apagada: true, apagadaEm: exclusao.excluidaEm },
      confirmar: () => removerExclusaoConfirmada(db, usuarioLocal, exclusao),
    };
  }

  async function subirReceitas() {
    const sujas = await listarReceitasSujas(db, usuarioLocal);
    const cabem = sujas.filter((s) => receitaCabeNaNuvem(s.receita));
    resumo.foraDoLimite = sujas.length - cabem.length;
    const marcas = await listarExclusoesPendentes(db, usuarioLocal);

    for (const lote of emLotes([...cabem.map(itemDaReceita), ...marcas.map(itemDaMarca)])) {
      seguir();
      await nuvem.gravarLote(
        uid!,
        lote.map(({ uuid, documento }) => ({ uuid, documento })),
      );
      for (const item of lote) await item.confirmar();
      resumo.enviadas += lote.length;
    }
  }

  async function subirSalvas() {
    seguir();
    const pessoa = await prepararEnvioDasSalvas(db, usuarioLocal, agora());
    if (!pessoa) return;
    await nuvem.gravarPessoa(uid!, pessoa);
    await marcarSalvasEnviadas(db, usuarioLocal, pessoa.atualizadoEm);
  }

  try {
    await baixarReceitas();
    await baixarSalvas();
    await subirReceitas();
    await subirSalvas();
    await gravarUltimaSincronizacao(db, usuarioLocal, agora());
    return resumo;
  } catch (erro) {
    if (erro instanceof Cancelada) return null;
    throw erro;
  } finally {
    // Só o motivo e a contagem: nunca o conteúdo nem o `uuid`.
    for (const [motivo, total] of recusas) {
      registrarAviso('Documentos da nuvem ignorados.', { code: `${motivo}.${total}` });
    }
    if (mudou) avisarMudancaDeReceitas();
  }
}
