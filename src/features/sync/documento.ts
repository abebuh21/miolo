/** Receita local ↔ documento do Firestore (desenho em docs/nuvem.md). Só funções puras. */
import { motivosParaNaoSubir, LIMITE_INGREDIENTES, LIMITE_PASSOS } from '@/features/recipes/limites';
import {
  UNIDADES_INGREDIENTE,
  type NovaReceita,
  type NovoIngrediente,
  type NovoPasso,
} from '@/features/recipes/types';
import { validarReceita } from '@/features/recipes/validation';

import type { DocumentoNaNuvem } from './nuvem';

/** O que sobe e desce de uma receita: o conteúdo e o que o formulário não edita. */
export type ReceitaSincronizavel = {
  uuid: string;
  icone: string;
  criadaEm: string;
  atualizadaEm: string;
  excluidaEm: string | null;
  receita: NovaReceita;
};

export type DocumentoDeReceita = {
  uuid: string;
  titulo: string;
  categoria: string;
  icone: string;
  nivel: string | null;
  tempoTotalMin: number | null;
  rendimentoQtd: number;
  rendimentoUnidade: string;
  videoUrl: string | null;
  criadaEm: string;
  atualizadaEm: string;
  excluidaEm: string | null;
  ingredientes: {
    nome: string;
    quantidade: number | null;
    unidade: string;
    escala: boolean;
    substituto: string | null;
  }[];
  passos: { titulo: string; instrucao: string; duracaoSeg: number | null }[];
};

export type MarcaDeExclusao = { uuid: string; apagada: true; apagadaEm: string };

export type MotivoDeRecusa = 'id' | 'chaves' | 'tipo' | 'data' | 'limite' | 'invalida';

export type DocumentoLido =
  | { tipo: 'receita'; receita: ReceitaSincronizavel }
  | { tipo: 'marca'; uuid: string }
  | { tipo: 'recusado'; motivo: MotivoDeRecusa };

export function paraDocumento(dados: ReceitaSincronizavel): DocumentoDeReceita {
  const { receita } = dados;
  return {
    uuid: dados.uuid,
    titulo: receita.titulo,
    categoria: receita.categoria,
    icone: dados.icone,
    nivel: receita.nivel ?? null,
    tempoTotalMin: receita.tempoTotalMin ?? null,
    rendimentoQtd: receita.rendimentoQtd,
    rendimentoUnidade: receita.rendimentoUnidade,
    videoUrl: receita.videoUrl ?? null,
    criadaEm: dados.criadaEm,
    atualizadaEm: dados.atualizadaEm,
    excluidaEm: dados.excluidaEm,
    ingredientes: receita.ingredientes.map((i) => ({
      nome: i.nome,
      quantidade: i.quantidade,
      unidade: i.unidade,
      escala: i.escala ?? true,
      substituto: i.substituto ?? null,
    })),
    passos: receita.passos.map((p) => ({
      titulo: p.titulo,
      instrucao: p.instrucao,
      duracaoSeg: p.duracaoSeg ?? null,
    })),
  };
}

const CHAVES: (keyof DocumentoDeReceita)[] = [
  'uuid',
  'titulo',
  'categoria',
  'icone',
  'nivel',
  'tempoTotalMin',
  'rendimentoQtd',
  'rendimentoUnidade',
  'videoUrl',
  'criadaEm',
  'atualizadaEm',
  'excluidaEm',
  'ingredientes',
  'passos',
];

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const ehTexto = (v: unknown): v is string => typeof v === 'string';
const ehNumero = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);
const textoOuNulo = (v: unknown): v is string | null => v === null || ehTexto(v);
const numeroOuNulo = (v: unknown): v is number | null => v === null || ehNumero(v);
const ehObjeto = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

/** O formato de `toISOString()`, o único que o app grava e que ordena como texto. */
export function ehDataIso(v: unknown): v is string {
  if (!ehTexto(v)) return false;
  const data = new Date(v);
  return !Number.isNaN(data.getTime()) && data.toISOString() === v;
}

function lerIngrediente(v: unknown): NovoIngrediente | null {
  if (!ehObjeto(v)) return null;
  const { nome, quantidade, unidade, escala, substituto } = v;
  if (!ehTexto(nome) || !numeroOuNulo(quantidade) || !ehTexto(unidade)) return null;
  if (typeof escala !== 'boolean' || !textoOuNulo(substituto)) return null;
  return {
    nome: nome.trim(),
    quantidade,
    unidade: unidade as (typeof UNIDADES_INGREDIENTE)[number],
    escala,
    substituto: substituto?.trim() || null,
  };
}

function lerPasso(v: unknown): NovoPasso | null {
  if (!ehObjeto(v)) return null;
  const { titulo, instrucao, duracaoSeg } = v;
  if (!ehTexto(titulo) || !ehTexto(instrucao) || !numeroOuNulo(duracaoSeg)) return null;
  return { titulo: titulo.trim(), instrucao: instrucao.trim(), duracaoSeg };
}

/** Nada do que vem da nuvem é confiado: as regras não conferem o conteúdo das listas. */
export function lerDocumento(documento: DocumentoNaNuvem): DocumentoLido {
  const recusar = (motivo: MotivoDeRecusa): DocumentoLido => ({ tipo: 'recusado', motivo });
  const { id, dados, servidorAtualizadoEm } = documento;

  if (!UUID.test(id) || dados.uuid !== id) return recusar('id');
  // A marca vale mesmo com algum campo estranho: uma exclusão não pode se perder por isso.
  if (dados.apagada === true) return { tipo: 'marca', uuid: id };
  if (!servidorAtualizadoEm) return recusar('data');
  if (
    Object.keys(dados).length !== CHAVES.length ||
    CHAVES.some((chave) => dados[chave] === undefined)
  ) {
    return recusar('chaves');
  }

  const {
    titulo,
    categoria,
    icone,
    nivel,
    tempoTotalMin,
    rendimentoQtd,
    rendimentoUnidade,
    videoUrl,
    criadaEm,
    atualizadaEm,
    excluidaEm,
    ingredientes,
    passos,
  } = dados;

  if (!ehTexto(titulo) || !ehTexto(categoria) || !ehTexto(icone) || !textoOuNulo(nivel)) {
    return recusar('tipo');
  }
  if (!numeroOuNulo(tempoTotalMin) || !ehNumero(rendimentoQtd)) return recusar('tipo');
  if (!ehTexto(rendimentoUnidade) || !textoOuNulo(videoUrl)) return recusar('tipo');
  if (!Array.isArray(ingredientes) || !Array.isArray(passos)) return recusar('tipo');
  if (!ehDataIso(criadaEm) || !ehDataIso(atualizadaEm)) return recusar('data');
  if (excluidaEm !== null && !ehDataIso(excluidaEm)) return recusar('data');
  if (ingredientes.length > LIMITE_INGREDIENTES || passos.length > LIMITE_PASSOS) {
    return recusar('limite');
  }
  if (!icone || icone.length > 80) return recusar('limite');

  const lidos = ingredientes.map(lerIngrediente);
  const etapas = passos.map(lerPasso);
  if (lidos.includes(null) || etapas.includes(null)) return recusar('tipo');

  const receita: NovaReceita = {
    titulo: titulo.trim(),
    categoria: categoria as NovaReceita['categoria'],
    nivel: nivel as NovaReceita['nivel'],
    tempoTotalMin,
    rendimentoQtd,
    rendimentoUnidade: rendimentoUnidade.trim(),
    videoUrl: videoUrl?.trim() || null,
    ingredientes: lidos as NovoIngrediente[],
    passos: etapas as NovoPasso[],
  };
  if (motivosParaNaoSubir(receita).length > 0) return recusar('limite');
  if (validarReceita(receita).length > 0) return recusar('invalida');

  return {
    tipo: 'receita',
    receita: { uuid: id, icone, criadaEm, atualizadaEm, excluidaEm, receita },
  };
}
