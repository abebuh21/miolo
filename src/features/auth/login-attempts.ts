export const MAX_TENTATIVAS = 5;
export const ESPERA_EM_SEGUNDOS = 30;

type Registro = { falhas: number; bloqueadoAte: number };

/**
 * Conta falhas seguidas por e-mail, só na memória: fechar o app zera. Depois de 5 erros
 * seguidos a conta espera 30 segundos; um acerto zera a contagem.
 */
export class LimiteDeTentativas {
  private readonly registros = new Map<string, Registro>();

  private chave(email: string) {
    return email.trim().toLowerCase();
  }

  /** Segundos que faltam para poder tentar de novo; 0 se já pode. */
  segundosDeEspera(email: string, agora: Date): number {
    const registro = this.registros.get(this.chave(email));
    if (!registro) return 0;
    return Math.max(0, Math.ceil((registro.bloqueadoAte - agora.getTime()) / 1000));
  }

  registrarFalha(email: string, agora: Date): void {
    const chave = this.chave(email);
    const atual = this.registros.get(chave) ?? { falhas: 0, bloqueadoAte: 0 };
    const falhas = atual.falhas + 1;

    if (falhas >= MAX_TENTATIVAS) {
      this.registros.set(chave, {
        falhas: 0,
        bloqueadoAte: agora.getTime() + ESPERA_EM_SEGUNDOS * 1000,
      });
    } else {
      this.registros.set(chave, { ...atual, falhas });
    }
  }

  registrarSucesso(email: string): void {
    this.registros.delete(this.chave(email));
  }
}
