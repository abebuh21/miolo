import { ESPERA_EM_SEGUNDOS, LimiteDeTentativas, MAX_TENTATIVAS } from '../login-attempts';

const T0 = new Date('2026-05-01T10:00:00.000Z');
const depois = (segundos: number) => new Date(T0.getTime() + segundos * 1000);

function falharVezes(limite: LimiteDeTentativas, vezes: number, email = 'ana@exemplo.com') {
  for (let i = 0; i < vezes; i++) limite.registrarFalha(email, T0);
}

describe('tentativas de login', () => {
  it('permite até 4 erros seguidos', () => {
    const limite = new LimiteDeTentativas();
    falharVezes(limite, MAX_TENTATIVAS - 1);

    expect(limite.segundosDeEspera('ana@exemplo.com', T0)).toBe(0);
  });

  it('no quinto erro seguido espera 30 segundos', () => {
    const limite = new LimiteDeTentativas();
    falharVezes(limite, MAX_TENTATIVAS);

    expect(limite.segundosDeEspera('ana@exemplo.com', T0)).toBe(ESPERA_EM_SEGUNDOS);
    expect(limite.segundosDeEspera('ana@exemplo.com', depois(10))).toBe(20);
    expect(limite.segundosDeEspera('ana@exemplo.com', depois(29.2))).toBe(1);
    expect(limite.segundosDeEspera('ana@exemplo.com', depois(30))).toBe(0);
  });

  it('depois da espera a contagem recomeça do zero', () => {
    const limite = new LimiteDeTentativas();
    falharVezes(limite, MAX_TENTATIVAS);

    limite.registrarFalha('ana@exemplo.com', depois(31));

    expect(limite.segundosDeEspera('ana@exemplo.com', depois(31))).toBe(0);
  });

  it('um acerto zera os erros anteriores', () => {
    const limite = new LimiteDeTentativas();
    falharVezes(limite, MAX_TENTATIVAS - 1);
    limite.registrarSucesso('ana@exemplo.com');
    falharVezes(limite, MAX_TENTATIVAS - 1);

    expect(limite.segundosDeEspera('ana@exemplo.com', T0)).toBe(0);
  });

  it('cada e-mail tem a sua contagem, sem diferenciar maiúsculas', () => {
    const limite = new LimiteDeTentativas();
    falharVezes(limite, MAX_TENTATIVAS, 'Ana@Exemplo.com');

    expect(limite.segundosDeEspera('ana@exemplo.com', T0)).toBe(ESPERA_EM_SEGUNDOS);
    expect(limite.segundosDeEspera('bia@exemplo.com', T0)).toBe(0);
  });
});
