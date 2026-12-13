/**
 * @jest-environment node
 */
import {
  ESPERAS_EM_SEGUNDOS,
  LimiteDeTentativas,
  MAX_EMAILS,
  MAX_TENTATIVAS,
} from '../login-attempts';
import { cofreFalso } from '../testing/cofre-falso';

const T0 = new Date('2026-05-01T10:00:00.000Z');
const depois = (segundos: number) => new Date(T0.getTime() + segundos * 1000);
const ANA = 'ana@exemplo.com';
const PRIMEIRA_ESPERA = ESPERAS_EM_SEGUNDOS[0];

async function falharVezes(limite: LimiteDeTentativas, vezes: number, email = ANA, quando = T0) {
  for (let i = 0; i < vezes; i++) await limite.registrarFalha(email, quando);
}

const novo = (cofre = cofreFalso()) => new LimiteDeTentativas(cofre);

afterEach(() => jest.restoreAllMocks());

describe('tentativas de login', () => {
  it('permite até 4 erros seguidos', async () => {
    const limite = novo();
    await falharVezes(limite, MAX_TENTATIVAS - 1);

    expect(await limite.segundosDeEspera(ANA, T0)).toBe(0);
  });

  it('no quinto erro seguido espera 30 segundos', async () => {
    const limite = novo();
    await falharVezes(limite, MAX_TENTATIVAS);

    expect(await limite.segundosDeEspera(ANA, T0)).toBe(PRIMEIRA_ESPERA);
    expect(await limite.segundosDeEspera(ANA, depois(10))).toBe(20);
    expect(await limite.segundosDeEspera(ANA, depois(29.2))).toBe(1);
    expect(await limite.segundosDeEspera(ANA, depois(30))).toBe(0);
  });

  it('a espera cresce a cada rodada: 30 s, 1 min, 5 min, 15 min e fica em 15 min', async () => {
    const limite = novo();
    const esperas: number[] = [];
    let agora = 0;

    for (let rodada = 0; rodada < 6; rodada++) {
      await falharVezes(limite, MAX_TENTATIVAS, ANA, depois(agora));
      const espera = await limite.segundosDeEspera(ANA, depois(agora));
      esperas.push(espera);
      agora += espera;
    }

    expect(esperas).toEqual([30, 60, 300, 900, 900, 900]);
  });

  it('passado o bloqueio, são mais 5 erros até o próximo', async () => {
    const limite = novo();
    await falharVezes(limite, MAX_TENTATIVAS);
    await falharVezes(limite, MAX_TENTATIVAS - 1, ANA, depois(31));

    expect(await limite.segundosDeEspera(ANA, depois(31))).toBe(0);
  });

  it('um acerto zera os erros e as rodadas', async () => {
    const limite = novo();
    await falharVezes(limite, MAX_TENTATIVAS * 2);
    await limite.registrarSucesso(ANA);
    await falharVezes(limite, MAX_TENTATIVAS - 1);

    expect(await limite.segundosDeEspera(ANA, T0)).toBe(0);
    await falharVezes(limite, 1);
    expect(await limite.segundosDeEspera(ANA, T0)).toBe(PRIMEIRA_ESPERA);
  });

  it('cada e-mail tem a sua contagem, sem diferenciar maiúsculas', async () => {
    const limite = novo();
    await falharVezes(limite, MAX_TENTATIVAS, ' Ana@Exemplo.com ');

    expect(await limite.segundosDeEspera(ANA, T0)).toBe(PRIMEIRA_ESPERA);
    expect(await limite.segundosDeEspera('bia@exemplo.com', T0)).toBe(0);
  });

  it('falhas quase simultâneas contam todas', async () => {
    const limite = novo();
    await Promise.all(Array.from({ length: MAX_TENTATIVAS }, () => limite.registrarFalha(ANA, T0)));

    expect(await limite.segundosDeEspera(ANA, T0)).toBe(PRIMEIRA_ESPERA);
  });

  it('relógio atrasado não prende além de 15 minutos', async () => {
    const limite = novo();
    await falharVezes(limite, MAX_TENTATIVAS);

    const ontem = depois(-24 * 3600);
    expect(await limite.segundosDeEspera(ANA, ontem)).toBe(900);
    expect(await limite.segundosDeEspera(ANA, new Date(ontem.getTime() + 900_000))).toBe(0);
  });
});

describe('o que fica guardado', () => {
  it('fechar e abrir o app não zera o bloqueio nem a rodada', async () => {
    const cofre = cofreFalso();
    await falharVezes(novo(cofre), MAX_TENTATIVAS);

    const reaberto = novo(cofre);
    expect(await reaberto.segundosDeEspera(ANA, depois(10))).toBe(20);

    await falharVezes(novo(cofre), MAX_TENTATIVAS, ANA, depois(30));
    expect(await novo(cofre).segundosDeEspera(ANA, depois(30))).toBe(60);
  });

  it.each([
    'não é json',
    '{}',
    'null',
    '"texto"',
    '[1,2,3]',
    '[["ana@exemplo.com"]]',
    '[["ana@exemplo.com",-1,0,0]]',
    '[["ana@exemplo.com",0,0,"amanhã"]]',
  ])('estado corrompido (%s) vale como sem registro', async (texto) => {
    const limite = novo(cofreFalso(texto));

    expect(await limite.segundosDeEspera(ANA, T0)).toBe(0);
    await falharVezes(limite, MAX_TENTATIVAS);
    expect(await limite.segundosDeEspera(ANA, T0)).toBe(PRIMEIRA_ESPERA);
  });

  it(`guarda no máximo ${MAX_EMAILS} e-mails, descartando os mais antigos já liberados`, async () => {
    const cofre = cofreFalso();
    const limite = novo(cofre);
    for (let i = 0; i <= MAX_EMAILS; i++) await falharVezes(limite, 1, `p${i}@exemplo.com`);

    const emails = (JSON.parse(cofre.texto!) as [string][]).map(([email]) => email);
    expect(emails).toHaveLength(MAX_EMAILS);
    expect(emails).not.toContain('p0@exemplo.com');
    expect(emails).toContain(`p${MAX_EMAILS}@exemplo.com`);
  });

  it('encher de e-mails inventados não apaga quem está bloqueado nem quase bloqueado', async () => {
    const limite = novo();
    await falharVezes(limite, MAX_TENTATIVAS, 'bloqueada@exemplo.com');
    await falharVezes(limite, MAX_TENTATIVAS - 1);
    for (let i = 0; i < MAX_EMAILS * 2; i++) await falharVezes(limite, 1, `x${i}@exemplo.com`);

    expect(await limite.segundosDeEspera('bloqueada@exemplo.com', T0)).toBe(PRIMEIRA_ESPERA);
    await falharVezes(limite, 1);
    expect(await limite.segundosDeEspera(ANA, T0)).toBe(PRIMEIRA_ESPERA);
  });

  it('e-mails enormes não estouram o tamanho do cofre', async () => {
    const cofre = cofreFalso();
    const limite = novo(cofre);
    for (let i = 0; i < MAX_EMAILS; i++) {
      await falharVezes(limite, 1, `${i}${'a'.repeat(5000)}@exemplo.com`);
    }

    expect(cofre.texto!.length).toBeLessThanOrEqual(2000);
  });

  it('se o cofre falhar, o limite continua valendo enquanto o app estiver aberto', async () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const limite = new LimiteDeTentativas({
      ler: async () => {
        throw new Error('cofre indisponível');
      },
      gravar: async () => {
        throw new Error('cofre indisponível');
      },
    });

    await falharVezes(limite, MAX_TENTATIVAS);

    expect(await limite.segundosDeEspera(ANA, T0)).toBe(PRIMEIRA_ESPERA);
    expect(warn).toHaveBeenCalled();
  });
});
