import { LIMITE_INGREDIENTES, LIMITE_PASSOS, LIMITE_TITULO } from '@/features/recipes/limites';

import {
  ErroDaNuvem,
  textoDoHorario,
  type ArmazenamentoNaNuvem,
  type DocumentoNaNuvem,
  type Gravacao,
  type PessoaNaNuvem,
} from '../nuvem';

type Operacao =
  | 'lerReceitas'
  | 'lerPessoa'
  | 'gravarPessoa'
  | 'gravarLote'
  // As três de `apagarTudo`: cada página é uma leitura e um lote.
  | 'lerParaApagar'
  | 'apagarLote'
  | 'apagarPessoa';
type Guardado = { dados: Record<string, unknown>; horario: string };
type Falha = { operacao: Operacao; code: string; depois: number; vezes: number };

const copiar = <T>(valor: T): T => JSON.parse(JSON.stringify(valor)) as T;

/**
 * Firestore em memória: relógio próprio e crescente, o mesmo horário para um lote, paginação,
 * lote tudo ou nada e as regras de `firestore.rules` que importam para o motor.
 */
export function criarNuvemFalsa({ tamanhoDaPagina = 300, porExclusao = 400 } = {}) {
  const receitas = new Map<string, Map<string, Guardado>>();
  const pessoas = new Map<string, Record<string, unknown>>();
  const falhas: Falha[] = [];
  let relogio = 0;

  const doUsuario = (uid: string) => {
    let docs = receitas.get(uid);
    if (!docs) receitas.set(uid, (docs = new Map()));
    return docs;
  };
  const proximoHorario = () => textoDoHorario(++relogio, 0);

  const nuvem = {
    uid: null as string | null,
    /** Uma entrada por gravação confirmada: os `uuid` do lote, ou `pessoa`. */
    escritas: [] as string[][],
    leituras: 0,
    /** Quantos documentos saíram em cada lote de exclusão. */
    exclusoes: [] as number[],
    /** Chamado antes de cada lote, para simular algo acontecendo durante o envio. */
    antesDeGravar: undefined as undefined | (() => Promise<void>),
    /** O próximo lote cai depois de metade das gravações, sem nada ficar valendo. */
    cairNoMeioDoLote: false,

    /** `depois`: quantas chamadas passam antes de começar a falhar. */
    falhar(operacao: Operacao, code = 'unavailable', { depois = 0, vezes = 1 } = {}) {
      falhas.push({ operacao, code, depois, vezes });
    },
    documento: (uid: string, uuid: string) => doUsuario(uid).get(uuid)?.dados,
    documentos: (uid: string) => [...doUsuario(uid).keys()],
    pessoa: (uid: string) => pessoas.get(uid),
    /** Grava sem passar pelas regras, como pelo console. */
    plantar(uid: string, id: string, dados: Record<string, unknown>) {
      doUsuario(uid).set(id, { dados: copiar(dados), horario: proximoHorario() });
    },
    plantarPessoa(uid: string, dados: Record<string, unknown>) {
      pessoas.set(uid, copiar(dados));
    },
  };

  function chamar(operacao: Operacao, uid: string) {
    for (const falha of falhas) {
      if (falha.operacao !== operacao || falha.vezes === 0) continue;
      if (falha.depois > 0) {
        falha.depois -= 1;
        continue;
      }
      falha.vezes -= 1;
      throw new ErroDaNuvem(falha.code);
    }
    if (uid !== nuvem.uid) throw new ErroDaNuvem('permission-denied');
  }

  function conferirRegras(uuid: string, novo: Record<string, unknown>, atual?: Guardado) {
    const nega = () => {
      throw new ErroDaNuvem('permission-denied');
    };
    if (novo.uuid !== uuid) nega();
    if ('apagada' in novo) return;
    if (atual?.dados.apagada) nega();
    const titulo = novo.titulo as string;
    if (!titulo || titulo.length > LIMITE_TITULO) nega();
    if ((novo.ingredientes as unknown[]).length > LIMITE_INGREDIENTES) nega();
    if ((novo.passos as unknown[]).length > LIMITE_PASSOS) nega();
  }

  const armazenamento: ArmazenamentoNaNuvem = {
    async uidLogado() {
      return nuvem.uid;
    },

    async lerReceitas(uid, desde, proxima) {
      chamar('lerReceitas', uid);
      nuvem.leituras += 1;
      const ordenados = [...doUsuario(uid)]
        .filter(([, guardado]) => !desde || guardado.horario >= desde)
        .sort(([a, x], [b, y]) => x.horario.localeCompare(y.horario) || a.localeCompare(b));
      const inicio = (proxima as number | null) ?? 0;
      const fim = inicio + tamanhoDaPagina;
      const documentos: DocumentoNaNuvem[] = ordenados.slice(inicio, fim).map(([id, guardado]) => ({
        id,
        dados: copiar(guardado.dados),
        servidorAtualizadoEm: guardado.horario,
      }));
      return { documentos, proxima: fim < ordenados.length ? fim : null };
    },

    async lerPessoa(uid) {
      chamar('lerPessoa', uid);
      const dados = pessoas.get(uid);
      return dados ? copiar(dados) : null;
    },

    async gravarPessoa(uid: string, pessoa: PessoaNaNuvem) {
      chamar('gravarPessoa', uid);
      pessoas.set(uid, copiar(pessoa));
      nuvem.escritas.push(['pessoa']);
    },

    async gravarLote(uid: string, itens: Gravacao[]) {
      await nuvem.antesDeGravar?.();
      chamar('gravarLote', uid);
      const docs = doUsuario(uid);
      // Confere tudo antes de gravar qualquer coisa.
      for (const { uuid, documento } of itens) conferirRegras(uuid, documento, docs.get(uuid));
      const horario = proximoHorario();
      const depois = new Map(docs);
      for (const [indice, { uuid, documento }] of itens.entries()) {
        if (nuvem.cairNoMeioDoLote && indice === Math.floor(itens.length / 2)) {
          nuvem.cairNoMeioDoLote = false;
          throw new ErroDaNuvem('unavailable');
        }
        depois.set(uuid, { dados: copiar(documento), horario });
      }
      receitas.set(uid, depois);
      nuvem.escritas.push(itens.map((item) => item.uuid));
    },

    async apagarTudo(uid, antesDeApagar) {
      let avisado = false;
      const avisar = async () => {
        if (!avisado) await antesDeApagar?.();
        avisado = true;
      };
      for (;;) {
        chamar('lerParaApagar', uid);
        const pagina = [...doUsuario(uid).keys()].slice(0, porExclusao);
        if (pagina.length === 0) break;
        await avisar();
        chamar('apagarLote', uid);
        for (const id of pagina) doUsuario(uid).delete(id);
        nuvem.exclusoes.push(pagina.length);
      }
      await avisar();
      chamar('apagarPessoa', uid);
      pessoas.delete(uid);
    },
  };

  return Object.assign(nuvem, armazenamento);
}
