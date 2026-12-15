/** Quando rodar a sincronização. Um ciclo por vez; o que chega durante um vira um ciclo extra. */
import { CODIGOS_DE_REDE, CODIGOS_DE_SESSAO_ENCERRADA } from '@/lib/firebase/codigos';
import { registrarAviso } from '@/lib/log';

import type { ResumoDaSincronizacao } from './sincronizar';

export const ESPERA_APOS_EDITAR_MS = 20_000;
export const INTERVALO_NO_PRIMEIRO_PLANO_MS = 60_000;
export const ESPERAS_APOS_FALHA_MS = [2, 4, 8, 15].map((minutos) => minutos * 60_000);

/** Repetir sozinho não resolve: só o próximo gatilho tenta de novo. */
const SEM_PERMISSAO = 'permission-denied';

export type EstadoDaSincronizacao = {
  situacao: 'ociosa' | 'sincronizando' | 'semConexao' | 'erro';
  /** Data ISO do último ciclo completo. */
  ultima: string | null;
  foraDoLimite: number;
};

export const ESTADO_INICIAL: EstadoDaSincronizacao = {
  situacao: 'ociosa',
  ultima: null,
  foraDoLimite: 0,
};

export type DependenciasDoAgendador = {
  executar: (cancelado: () => boolean) => Promise<ResumoDaSincronizacao | null>;
  lerUltima: () => Promise<string | null>;
  /** Os dois devolvem como deixar de ouvir. */
  aoVoltarAoPrimeiroPlano: (ouvinte: () => void) => () => void;
  aoEditar: (ouvinte: () => void) => () => void;
  aoMudarEstado: (estado: EstadoDaSincronizacao) => void;
  /** A conta não vale mais: o agendador já parou. */
  aoEncerrarSessao: () => void;
  agora?: () => number;
};

export function criarAgendador(dependencias: DependenciasDoAgendador) {
  const { executar, lerUltima, aoMudarEstado } = dependencias;
  const agora = dependencias.agora ?? Date.now;

  let estado = ESTADO_INICIAL;
  let parado = false;
  let rodando = false;
  let pendente = false;
  let falhasSeguidas = 0;
  let ultimoInicio = -Infinity;
  let esperaDaEdicao: ReturnType<typeof setTimeout> | undefined;
  let novaTentativa: ReturnType<typeof setTimeout> | undefined;
  let desinscrever: (() => void)[] = [];

  function publicar(mudanca: Partial<EstadoDaSincronizacao>) {
    if (parado) return;
    estado = { ...estado, ...mudanca };
    aoMudarEstado(estado);
  }

  function parar() {
    parado = true;
    clearTimeout(esperaDaEdicao);
    clearTimeout(novaTentativa);
    desinscrever.forEach((deixar) => deixar());
  }

  async function rodar(): Promise<void> {
    if (parado) return;
    if (rodando) {
      pendente = true;
      return;
    }
    rodando = true;
    do {
      pendente = false;
      clearTimeout(novaTentativa);
      ultimoInicio = agora();
      publicar({ situacao: 'sincronizando' });
      try {
        const resumo = await executar(() => parado);
        falhasSeguidas = 0;
        publicar({
          situacao: 'ociosa',
          ...(resumo && {
            ultima: new Date(agora()).toISOString(),
            foraDoLimite: resumo.foraDoLimite,
          }),
        });
      } catch (erro) {
        // Sem ciclo extra depois de falhar: o próximo gatilho tenta de novo.
        pendente = false;
        if (parado) break;
        const code = (erro as { code?: unknown }).code;
        registrarAviso('Não foi possível sincronizar.', {
          code: typeof code === 'string' ? code : 'desconhecido',
        });
        const texto = typeof code === 'string' ? code : '';
        if (CODIGOS_DE_SESSAO_ENCERRADA.includes(texto)) {
          parar();
          dependencias.aoEncerrarSessao();
          break;
        }
        publicar({ situacao: CODIGOS_DE_REDE.includes(texto) ? 'semConexao' : 'erro' });
        if (texto !== SEM_PERMISSAO) {
          const ultimaEspera = ESPERAS_APOS_FALHA_MS.length - 1;
          const espera = ESPERAS_APOS_FALHA_MS[Math.min(falhasSeguidas, ultimaEspera)];
          falhasSeguidas += 1;
          novaTentativa = setTimeout(rodar, espera);
        }
      }
    } while (pendente && !parado);
    rodando = false;
  }

  return {
    iniciar() {
      desinscrever = [
        dependencias.aoVoltarAoPrimeiroPlano(() => {
          if (agora() - ultimoInicio >= INTERVALO_NO_PRIMEIRO_PLANO_MS) void rodar();
        }),
        dependencias.aoEditar(() => {
          clearTimeout(esperaDaEdicao);
          esperaDaEdicao = setTimeout(rodar, ESPERA_APOS_EDITAR_MS);
        }),
      ];
      lerUltima()
        .then((ultima) => {
          if (ultima && !estado.ultima) publicar({ ultima });
        })
        .catch((erro) => registrarAviso('Não foi possível ler a última sincronização.', erro));
      void rodar();
    },

    /** Saiu da conta: nada mais é agendado e o ciclo em andamento é interrompido. */
    parar,
  };
}
