export type StatusDoTimer = 'parado' | 'rodando' | 'pausado' | 'terminado';

export type EstadoDoTimer = {
  status: StatusDoTimer;
  duracaoMs: number;
  restanteMs: number;
  /** Instante em que o tempo acaba. Só existe enquanto roda e fica registrado ao terminar. */
  fimEm: number | null;
};

/** `null` quando o passo não tem uma duração válida, ou seja, não tem timer. */
export function criarTimer(duracaoSeg: number | null | undefined): EstadoDoTimer | null {
  if (typeof duracaoSeg !== 'number' || !Number.isFinite(duracaoSeg) || duracaoSeg <= 0) {
    return null;
  }
  const duracaoMs = Math.round(duracaoSeg * 1000);
  return { status: 'parado', duracaoMs, restanteMs: duracaoMs, fimEm: null };
}

/** Recalcula o restante pelo relógio. Só o timer rodando muda. */
export function atualizar(timer: EstadoDoTimer, agora: number): EstadoDoTimer {
  if (timer.status !== 'rodando' || timer.fimEm === null) return timer;

  const restanteMs = Math.max(timer.fimEm - agora, 0);
  if (restanteMs === 0) return { ...timer, status: 'terminado', restanteMs: 0 };
  if (restanteMs === timer.restanteMs) return timer;
  return { ...timer, restanteMs };
}

/** Começa do parado ou retoma do pausado. */
export function iniciar(timer: EstadoDoTimer, agora: number): EstadoDoTimer {
  if (timer.status !== 'parado' && timer.status !== 'pausado') return timer;
  return { ...timer, status: 'rodando', fimEm: agora + timer.restanteMs };
}

export const retomar = iniciar;

export function pausar(timer: EstadoDoTimer, agora: number): EstadoDoTimer {
  const atual = atualizar(timer, agora);
  if (atual.status !== 'rodando') return atual;
  return { ...atual, status: 'pausado', fimEm: null };
}

export function reiniciar(timer: EstadoDoTimer): EstadoDoTimer {
  return { ...timer, status: 'parado', restanteMs: timer.duracaoMs, fimEm: null };
}

/** De 0 a 1. */
export function fracaoRestante(timer: EstadoDoTimer): number {
  if (timer.duracaoMs <= 0) return 0;
  return Math.min(Math.max(timer.restanteMs / timer.duracaoMs, 0), 1);
}

/** De 0 a 1: quanto do tempo já passou. É o que o anel preenche. */
export function fracaoDecorrida(timer: EstadoDoTimer): number {
  return 1 - fracaoRestante(timer);
}

const dois = (valor: number) => String(valor).padStart(2, '0');

/** "10:00", "00:01" e, a partir de uma hora, "1:00:00". Os segundos sobem: 00:00 só ao terminar. */
export function formatarRelogio(ms: number): string {
  const total = Math.max(Math.ceil(ms / 1000), 0);
  const horas = Math.floor(total / 3600);
  const minutos = Math.floor((total % 3600) / 60);
  const segundos = total % 60;
  return horas > 0
    ? `${horas}:${dois(minutos)}:${dois(segundos)}`
    : `${dois(minutos)}:${dois(segundos)}`;
}

type Parte = { valor: number; texto: string };

function partesDaDuracao(segundos: number): Parte[] {
  const total = Math.max(Math.round(segundos), 0);
  const horas = Math.floor(total / 3600);
  const minutos = Math.floor((total % 3600) / 60);
  const resto = total % 60;

  const partes: Parte[] = [];
  if (horas > 0) partes.push({ valor: horas, texto: `${horas} ${horas === 1 ? 'hora' : 'horas'}` });
  if (minutos > 0) {
    partes.push({ valor: minutos, texto: `${minutos} ${minutos === 1 ? 'minuto' : 'minutos'}` });
  }
  if (resto > 0 || partes.length === 0) {
    partes.push({ valor: resto, texto: `${resto} ${resto === 1 ? 'segundo' : 'segundos'}` });
  }
  return partes;
}

function juntar(partes: readonly Parte[]): string {
  const textos = partes.map(({ texto }) => texto);
  if (textos.length < 2) return textos.join('');
  return `${textos.slice(0, -1).join(', ')} e ${textos[textos.length - 1]}`;
}

/** "10 minutos", "1 minuto e 30 segundos", "1 hora". */
export function formatarDuracaoExtenso(segundos: number): string {
  return juntar(partesDaDuracao(segundos));
}

/** O que o leitor de tela fala: "9 minutos e 30 segundos restantes". */
export function falarRestante(ms: number): string {
  const partes = partesDaDuracao(Math.ceil(ms / 1000));
  const singular = partes.length === 1 && partes[0].valor === 1;
  return `${juntar(partes)} ${singular ? 'restante' : 'restantes'}`;
}

/** "os 10 minutos acabaram", "o 1 minuto acabou". */
export function textoDeFim(segundos: number): string {
  const partes = partesDaDuracao(segundos);
  const singular = partes[0].valor === 1;
  return `${singular ? 'o' : 'os'} ${juntar(partes)} ${singular ? 'acabou' : 'acabaram'}`;
}

export const ORIENTACAO_PADRAO = 'Confira como está e conclua o passo quando estiver pronto.';

/** Mensagem do estado "Tempo!". Não há campo de orientação nos passos, então vale o texto padrão. */
export function mensagemDeFim(segundos: number, orientacao: string = ORIENTACAO_PADRAO): string {
  const frase = textoDeFim(segundos);
  return `${frase[0].toUpperCase()}${frase.slice(1)}. ${orientacao}`;
}
