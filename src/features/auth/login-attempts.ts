import { registrarAviso } from '@/lib/log';

export const MAX_TENTATIVAS = 5;
/** Espera de cada rodada de bloqueio, em segundos. Depois da última, ela se repete. */
export const ESPERAS_EM_SEGUNDOS = [30, 60, 5 * 60, 15 * 60] as const;
export const MAX_EMAILS = 20;
/** Alguns iOS já recusaram valores acima de uns 2 KB no cofre; fica abaixo disso. */
const MAX_CARACTERES = 2000;
/** O maior e-mail que o cadastro aceita. O login não valida, então o excesso é cortado. */
const MAX_EMAIL = 254;
const MAIOR_ESPERA_MS = ESPERAS_EM_SEGUNDOS[ESPERAS_EM_SEGUNDOS.length - 1] * 1000;

/** Onde o estado fica (expo-secure-store no aparelho). Guarda um texto só, nunca a senha. */
export type ArmazenamentoDeTentativas = {
  ler: () => Promise<string | null>;
  gravar: (texto: string) => Promise<void>;
};

type Registro = {
  email: string;
  /** Erros seguidos desde o último bloqueio. */
  falhas: number;
  /** Quantos bloqueios já houve desde o último acerto. */
  rodada: number;
  /** Instante, em ms, até quando está bloqueado; 0 se nunca esteve. */
  bloqueadoAte: number;
};

const inteiroNaoNegativo = (valor: unknown) => Number.isInteger(valor) && (valor as number) >= 0;

/** No cofre vai uma lista `[email, falhas, rodada, bloqueadoAte]`, da falha mais antiga à nova. */
const serializar = (registros: Registro[]) =>
  JSON.stringify(registros.map((r) => [r.email, r.falhas, r.rodada, r.bloqueadoAte]));

function interpretar(texto: string | null): Registro[] {
  if (!texto) return [];
  try {
    const linhas: unknown = JSON.parse(texto);
    if (!Array.isArray(linhas)) return [];
    return linhas.flatMap((linha: unknown) => {
      if (!Array.isArray(linha) || linha.length !== 4) return [];
      const [email, falhas, rodada, bloqueadoAte] = linha;
      if (typeof email !== 'string' || ![falhas, rodada, bloqueadoAte].every(inteiroNaoNegativo)) {
        return [];
      }
      return [{ email, falhas, rodada, bloqueadoAte } as Registro];
    });
  } catch {
    // Conteúdo corrompido vale como "sem registro".
    return [];
  }
}

/**
 * Qual registro sai quando não cabe mais. Entre os já liberados, o de menos peso (sem rodada e
 * com menos falhas) e, no empate, o mais antigo: assim, errar em vários e-mails inventados não
 * apaga a contagem de um e-mail que já está perto do bloqueio. Se todos estiverem bloqueados,
 * sai o que seria liberado primeiro. O último da lista (o que acabou de falhar) nunca sai.
 */
function indiceParaDescartar(registros: Registro[], agora: number): number {
  const candidatos = registros.slice(0, -1);
  const liberados = candidatos.filter((r) => r.bloqueadoAte <= agora);
  const escolhido = liberados.length
    ? liberados.reduce((a, b) => (b.rodada - a.rodada || b.falhas - a.falhas) < 0 ? b : a)
    : candidatos.reduce((a, b) => (b.bloqueadoAte < a.bloqueadoAte ? b : a));
  return registros.indexOf(escolhido);
}

/**
 * Conta falhas seguidas por e-mail e guarda no cofre, então fechar o app não zera. A cada 5
 * erros seguidos há um bloqueio, e a espera cresce a cada rodada; um acerto zera tudo daquele
 * e-mail. Vale o relógio do aparelho: mudá-lo burla a espera (limite conhecido).
 */
export class LimiteDeTentativas {
  private registros: Registro[] | null = null;
  private fila: Promise<unknown> = Promise.resolve();

  constructor(private readonly armazenamento: ArmazenamentoDeTentativas) {}

  /** Segundos que faltam para poder tentar de novo; 0 se já pode. */
  segundosDeEspera(email: string, agora: Date): Promise<number> {
    return this.emFila(async () => {
      const registro = (await this.carregar()).find((r) => r.email === this.chave(email));
      if (!registro) return 0;

      // Relógio atrasado depois de um bloqueio não pode prender ninguém além da maior espera.
      const limite = agora.getTime() + MAIOR_ESPERA_MS;
      if (registro.bloqueadoAte > limite) {
        registro.bloqueadoAte = limite;
        await this.salvar();
      }
      return Math.max(0, Math.ceil((registro.bloqueadoAte - agora.getTime()) / 1000));
    });
  }

  registrarFalha(email: string, agora: Date): Promise<void> {
    return this.emFila(async () => {
      const registros = await this.carregar();
      const chave = this.chave(email);
      const posicao = registros.findIndex((r) => r.email === chave);
      const registro =
        posicao >= 0
          ? registros.splice(posicao, 1)[0]
          : { email: chave, falhas: 0, rodada: 0, bloqueadoAte: 0 };

      registro.falhas += 1;
      if (registro.falhas >= MAX_TENTATIVAS) {
        const indice = Math.min(registro.rodada, ESPERAS_EM_SEGUNDOS.length - 1);
        const espera = ESPERAS_EM_SEGUNDOS[indice];
        registro.bloqueadoAte = agora.getTime() + espera * 1000;
        registro.rodada += 1;
        registro.falhas = 0;
      }
      registros.push(registro);

      while (
        registros.length > MAX_EMAILS ||
        (registros.length > 1 && serializar(registros).length > MAX_CARACTERES)
      ) {
        registros.splice(indiceParaDescartar(registros, agora.getTime()), 1);
      }
      await this.salvar();
    });
  }

  registrarSucesso(email: string): Promise<void> {
    return this.emFila(async () => {
      const registros = await this.carregar();
      const posicao = registros.findIndex((r) => r.email === this.chave(email));
      if (posicao < 0) return;
      registros.splice(posicao, 1);
      await this.salvar();
    });
  }

  private chave(email: string) {
    return email.trim().toLowerCase().slice(0, MAX_EMAIL);
  }

  /** Uma operação por vez, para duas falhas quase juntas não virarem uma. */
  private emFila<T>(tarefa: () => Promise<T>): Promise<T> {
    const resultado = this.fila.then(tarefa);
    this.fila = resultado.catch(() => {});
    return resultado;
  }

  /** Lê o cofre uma vez; depois vale a cópia na memória, mesmo que gravar falhe. */
  private async carregar(): Promise<Registro[]> {
    if (!this.registros) {
      try {
        this.registros = interpretar(await this.armazenamento.ler());
      } catch (erro) {
        registrarAviso('Não foi possível ler as tentativas de login.', erro);
        this.registros = [];
      }
    }
    return this.registros;
  }

  private async salvar(): Promise<void> {
    try {
      await this.armazenamento.gravar(serializar(this.registros ?? []));
    } catch (erro) {
      registrarAviso('Não foi possível guardar as tentativas de login.', erro);
    }
  }
}
