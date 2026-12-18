import { AccessibilityInfo, AppState } from 'react-native';

import { limparMarcacoes } from '@/features/bench/use-checklist';

import {
  avancarPasso,
  comTimer,
  duracaoDoPreparoSeg,
  iniciarPreparo,
  minimizar,
  passoAtual,
  registrarSemNotificacao,
  retomar,
  voltarPasso,
  type EntradaDoPreparo,
  type PreparoAtivo,
} from './active-state';
import {
  atualizar,
  falarRestante,
  iniciar as iniciarRelogio,
  pausar,
  reiniciar,
  textoDeFim,
  type EstadoDoTimer,
} from './timer';
import { avisarFimDoTempo, cancelarAviso } from './timer-feedback';
import {
  agendarFim,
  cancelar,
  cancelarTudo,
  configurarNotificacoes,
  pedirPermissao,
} from './timer-notifications';

/**
 * O preparo em andamento vive aqui, fora da árvore de componentes, para continuar quando a tela
 * do Mão na massa fecha. Nada é gravado: fechar o app encerra o preparo.
 *
 * O relógio muda a cada 250 ms e não pode re-renderizar o app inteiro. Por isso há duas leituras:
 * a visão estável (passo, minimizado) e o timer do passo, que só quem mostra o tempo assina.
 */

const INTERVALO_MS = 250;
/** Se o tempo acabou há mais que isso, a notificação já avisou e o aparelho não toca nem vibra. */
const ATRASO_MAXIMO_MS = 10_000;

export type VisaoDoPreparo = Omit<PreparoAtivo, 'timer' | 'notificacaoId'>;

let preparo: PreparoAtivo | null = null;
let visao: VisaoDoPreparo | null = null;
/** Cada ação sobre o timer invalida o agendamento que ainda esperava a permissão. */
let versao = 0;
let intervalo: ReturnType<typeof setInterval> | null = null;
let assinaturaDoApp: { remove: () => void } | null = null;

const ouvintesDaVisao = new Set<() => void>();
const ouvintesDoRelogio = new Set<() => void>();

const anunciar = (texto: string) => AccessibilityInfo.announceForAccessibility(texto);

function derivarVisao({ timer: _timer, notificacaoId: _id, ...estavel }: PreparoAtivo): VisaoDoPreparo {
  return estavel;
}

function mesmaVisao(a: VisaoDoPreparo | null, b: VisaoDoPreparo | null): boolean {
  if (a === null || b === null) return a === b;
  return (Object.keys(a) as (keyof VisaoDoPreparo)[]).every((chave) => a[chave] === b[chave]);
}

const avisar = (ouvintes: Set<() => void>) => [...ouvintes].forEach((ouvinte) => ouvinte());

function definir(novo: PreparoAtivo | null) {
  const anterior = preparo;
  preparo = novo;

  const novaVisao = novo ? derivarVisao(novo) : null;
  if (!mesmaVisao(visao, novaVisao)) {
    visao = novaVisao;
    avisar(ouvintesDaVisao);
  }
  if (anterior?.timer !== novo?.timer) avisar(ouvintesDoRelogio);
  ajustarIntervalo();
}

/** O intervalo só existe enquanto o timer roda. O relógio é recalculado pelo horário, não por tique. */
function ajustarIntervalo() {
  const rodando = preparo?.timer?.status === 'rodando';
  if (rodando && !intervalo) {
    intervalo = setInterval(recalcular, INTERVALO_MS);
    assinaturaDoApp = AppState.addEventListener('change', (estado) => {
      if (estado === 'active') recalcular();
    });
  } else if (!rodando && intervalo) {
    clearInterval(intervalo);
    intervalo = null;
    assinaturaDoApp?.remove();
    assinaturaDoApp = null;
  }
}

function aoTerminar(timer: EstadoDoTimer) {
  anunciar('Tempo!');
  if (timer.fimEm !== null && Date.now() - timer.fimEm > ATRASO_MAXIMO_MS) return;
  avisarFimDoTempo();
}

function recalcular() {
  const atual = preparo;
  if (!atual?.timer) return;

  const antes = atual.timer;
  const depois = atualizar(antes, Date.now());
  if (depois === antes) return;

  definir(comTimer(atual, depois));
  if (antes.status !== 'terminado' && depois.status === 'terminado') aoTerminar(depois);
}

/** Nada agendado nem tocando do passo que acabou de sair. */
function largarOPasso() {
  versao += 1;
  void cancelarTudo();
  cancelarAviso();
}

// Leitura

export const lerVisao = () => visao;
export const lerTimer = () => preparo?.timer ?? null;
/** Fora do React: o preparo inteiro, para decidir o que fazer ao tocar num botão. */
export const obterPreparo = () => preparo;

export function assinarVisao(ouvinte: () => void) {
  ouvintesDaVisao.add(ouvinte);
  return () => {
    ouvintesDaVisao.delete(ouvinte);
  };
}

export function assinarRelogio(ouvinte: () => void) {
  ouvintesDoRelogio.add(ouvinte);
  return () => {
    ouvintesDoRelogio.delete(ouvinte);
  };
}

// Ciclo de vida do preparo

/** `false` quando já existe um preparo: só há um por vez. */
export function comecarPreparo(entrada: EntradaDoPreparo): boolean {
  if (preparo) return false;
  void configurarNotificacoes();
  definir(iniciarPreparo(entrada, Date.now()));
  return true;
}

export function minimizarPreparo() {
  if (preparo) definir(minimizar(preparo));
}

/** Abrir a tela do preparo: o aviso sonoro de um passo que acabou fora dela para de tocar. */
export function retomarPreparo() {
  if (!preparo) return;
  cancelarAviso();
  definir(retomar(preparo));
}

/** `true` quando o passo avançado era o último. Concluir a receita é `concluirPreparo`. */
export function avancarPreparo(): boolean {
  if (!preparo) return false;
  const proximo = avancarPasso(preparo);
  if (proximo.concluido) return true;
  largarOPasso();
  definir(proximo.preparo);
  return false;
}

export function voltarPreparo() {
  if (!preparo) return;
  const anterior = voltarPasso(preparo);
  if (anterior === preparo) return;
  largarOPasso();
  definir(anterior);
}

/** Sai do preparo sem concluir: cancela avisos e alarme e zera a lista de ingredientes marcados. */
export function encerrarPreparo() {
  const atual = preparo;
  if (!atual) return;
  largarOPasso();
  definir(null);
  limparMarcacoes(atual.receitaId);
}

export type PreparoConcluido = {
  receitaId: number;
  quantidade: string;
  duracaoSeg: number;
};

/** Termina o preparo e devolve o que a tela "pronta" precisa. */
export function concluirPreparo(): PreparoConcluido | null {
  const atual = preparo;
  if (!atual) return null;
  const concluido = {
    receitaId: atual.receitaId,
    quantidade: atual.quantidade,
    duracaoSeg: duracaoDoPreparoSeg(atual, Date.now()),
  };
  encerrarPreparo();
  return concluido;
}

/** Para o toque do fim do tempo sem mexer no timer: a pessoa já viu o aviso. */
export const silenciarAlarme = cancelarAviso;

// Timer do passo atual

async function agendar(fim: number, minhaVersao: number, titulo: string, duracaoSeg: number) {
  const permitida = await pedirPermissao();
  if (versao !== minhaVersao) return;
  if (!permitida) {
    if (preparo) definir(registrarSemNotificacao(preparo));
    return;
  }

  const segundos = (fim - Date.now()) / 1000;
  if (segundos <= 0) return;

  const id = await agendarFim({
    segundos,
    titulo: 'Tempo!',
    corpo: `${titulo}: ${textoDeFim(duracaoSeg)}.`,
  });
  if (versao !== minhaVersao) {
    await cancelar(id);
    return;
  }
  if (id && preparo) definir(comTimer(preparo, preparo.timer, id));
}

export function iniciarTimerDoPasso() {
  const atual = preparo;
  if (!atual?.timer) return;
  const proximo = iniciarRelogio(atual.timer, Date.now());
  if (proximo === atual.timer) return;

  versao += 1;
  cancelarAviso();
  definir(comTimer(atual, proximo, null));
  anunciar(atual.timer.status === 'pausado' ? 'Timer retomado' : 'Timer iniciado');

  const passo = passoAtual(atual);
  if (proximo.fimEm !== null && passo) {
    void agendar(proximo.fimEm, versao, passo.titulo, atual.timer.duracaoMs / 1000);
  }
}

export function pausarTimerDoPasso() {
  const atual = preparo;
  if (!atual?.timer) return;

  largarOPasso();
  const pausado = pausar(atual.timer, Date.now());
  definir(comTimer(atual, pausado, null));
  if (pausado.status === 'pausado') {
    anunciar(`Timer pausado. ${falarRestante(pausado.restanteMs)}`);
  } else if (atual.timer.status !== 'terminado' && pausado.status === 'terminado') {
    aoTerminar(pausado);
  }
}

export function reiniciarTimerDoPasso() {
  const atual = preparo;
  if (!atual?.timer) return;

  largarOPasso();
  definir(comTimer(atual, reiniciar(atual.timer), null));
  anunciar('Timer reiniciado');
}
