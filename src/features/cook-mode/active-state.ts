import { avancar, iniciar as iniciarSessao, progresso, voltar, type Progresso } from './session';
import { criarTimer, type EstadoDoTimer } from './timer';

/** O retrato do passo no instante em que o preparo começou. Editar a receita depois não muda este. */
export type PassoDoPreparo = {
  id: number;
  titulo: string;
  duracaoSeg: number | null;
};

export type EntradaDoPreparo = {
  receitaId: number;
  titulo: string;
  /** O valor da rota: a quantidade desejada, em texto. */
  quantidade: string;
  /** `atualizadaEm` da receita ao começar: serve para perceber que ela foi editada. */
  versaoDaReceita: string;
  passos: readonly PassoDoPreparo[];
};

export type PreparoAtivo = EntradaDoPreparo & {
  /** Posição do passo atual, começando em 0. */
  indice: number;
  iniciadoEm: number;
  minimizado: boolean;
  /** `null` quando o passo atual não tem duração. */
  timer: EstadoDoTimer | null;
  /** Aviso agendado para o fim do passo atual. */
  notificacaoId: string | null;
  /** Passo em que o aviso de notificações desligadas apareceu. `null`: ainda não apareceu neste preparo. */
  avisoSemNotificacaoNoPasso: number | null;
};

export type SituacaoDoPreparo = 'nenhum' | 'mesma' | 'outra';

export function iniciarPreparo(entrada: EntradaDoPreparo, agora: number): PreparoAtivo {
  return {
    ...entrada,
    indice: 0,
    iniciadoEm: agora,
    minimizado: false,
    timer: criarTimer(entrada.passos[0]?.duracaoSeg),
    notificacaoId: null,
    avisoSemNotificacaoNoPasso: null,
  };
}

/** Só existe um preparo por vez: com outra receita ativa, quem chama não pode começar. */
export function situacaoDoPreparo(
  ativo: PreparoAtivo | null,
  receitaId: number,
): SituacaoDoPreparo {
  if (!ativo) return 'nenhum';
  return ativo.receitaId === receitaId ? 'mesma' : 'outra';
}

type ComPassos = Pick<PreparoAtivo, 'indice' | 'passos'>;

const sessaoDe = (preparo: ComPassos) => ({
  ...iniciarSessao(preparo.passos.length),
  indice: preparo.indice,
});

export function progressoDoPreparo(preparo: ComPassos): Progresso {
  return progresso(sessaoDe(preparo));
}

export function passoAtual(preparo: ComPassos): PassoDoPreparo | undefined {
  return preparo.passos[preparo.indice];
}

/** Trocar de passo começa um timer novo, parado, e esquece o aviso agendado do anterior. */
function noPasso(preparo: PreparoAtivo, indice: number): PreparoAtivo {
  return {
    ...preparo,
    indice,
    timer: criarTimer(preparo.passos[indice]?.duracaoSeg),
    notificacaoId: null,
  };
}

/** No último passo, avançar só avisa que concluiu: quem chama encerra o preparo. */
export function avancarPasso(preparo: PreparoAtivo): { preparo: PreparoAtivo; concluido: boolean } {
  const proximo = avancar(sessaoDe(preparo));
  if (proximo.concluido) return { preparo, concluido: true };
  return { preparo: noPasso(preparo, proximo.estado.indice), concluido: false };
}

export function voltarPasso(preparo: PreparoAtivo): PreparoAtivo {
  const anterior = voltar(sessaoDe(preparo));
  return anterior.indice === preparo.indice ? preparo : noPasso(preparo, anterior.indice);
}

export function minimizar(preparo: PreparoAtivo): PreparoAtivo {
  return preparo.minimizado ? preparo : { ...preparo, minimizado: true };
}

export function retomar(preparo: PreparoAtivo): PreparoAtivo {
  return preparo.minimizado ? { ...preparo, minimizado: false } : preparo;
}

export function comTimer(
  preparo: PreparoAtivo,
  timer: EstadoDoTimer | null,
  notificacaoId: string | null = preparo.notificacaoId,
): PreparoAtivo {
  return { ...preparo, timer, notificacaoId };
}

/** O aviso aparece uma vez por preparo, no passo em que a falta de permissão foi percebida. */
export function registrarSemNotificacao(preparo: PreparoAtivo): PreparoAtivo {
  if (preparo.avisoSemNotificacaoNoPasso !== null) return preparo;
  return { ...preparo, avisoSemNotificacaoNoPasso: preparo.indice };
}

/** Segundos desde o início, para o resumo da tela "pronta". */
export function duracaoDoPreparoSeg(preparo: PreparoAtivo, agora: number): number {
  return Math.max(Math.round((agora - preparo.iniciadoEm) / 1000), 0);
}

/** Quem abre a tela do preparo por um link, sem passar pela Bancada, não tem onde ser perguntado: só é avisado. */
export const AVISO_OUTRO_PREPARO =
  'Já tem um preparo em andamento. Volte a ele ou encerre para começar outro.';

export const AVISO_RECEITA_MUDOU = 'A receita mudou. O preparo foi encerrado.';
export const AVISO_RECEITA_INDISPONIVEL =
  'A receita não está mais disponível. O preparo foi encerrado.';

type ReceitaLida = { excluidaEm: string | null; atualizadaEm: string };

/** Compara a receita de agora com a do início. `null`: ela não existe mais. */
export function avisoPorMudancaNaReceita(
  preparo: PreparoAtivo,
  receita: ReceitaLida | null,
): string | null {
  if (!receita || receita.excluidaEm) return AVISO_RECEITA_INDISPONIVEL;
  if (receita.atualizadaEm !== preparo.versaoDaReceita) return AVISO_RECEITA_MUDOU;
  return null;
}
