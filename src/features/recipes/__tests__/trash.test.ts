import {
  DIAS_NA_LIXEIRA,
  diasRestantes,
  estaExpirada,
  textoDeExclusao,
  textoDeRestante,
} from '../trash';

const EXCLUIDA = '2026-03-01T12:00:00.000Z';
const depois = (dias: number, ms = 0) =>
  new Date(Date.parse(EXCLUIDA) + dias * 24 * 60 * 60 * 1000 + ms);

describe('lixeira (RF18)', () => {
  it('guarda por 30 dias', () => {
    expect(DIAS_NA_LIXEIRA).toBe(30);
  });

  it.each([
    [0, 30, false],
    [1, 29, false],
    [29, 1, false],
    [30, 0, true],
    [31, 0, true],
  ])('depois de %i dias restam %i (expirada: %p)', (dias, restantes, expirada) => {
    expect(diasRestantes(EXCLUIDA, depois(dias))).toBe(restantes);
    expect(estaExpirada(EXCLUIDA, depois(dias))).toBe(expirada);
  });

  it('expira exatamente ao completar 30 dias', () => {
    expect(estaExpirada(EXCLUIDA, depois(30, -1))).toBe(false);
    expect(estaExpirada(EXCLUIDA, depois(30))).toBe(true);
  });

  it('não perde um dia só porque o calendário virou', () => {
    expect(diasRestantes('2026-03-01T23:59:00.000Z', new Date('2026-03-02T00:01:00.000Z'))).toBe(
      30,
    );
  });

  it('atravessa a virada de mês e de ano', () => {
    const excluida = '2026-12-15T10:00:00.000Z';
    expect(diasRestantes(excluida, new Date('2027-01-13T10:00:00.000Z'))).toBe(1);
    expect(estaExpirada(excluida, new Date('2027-01-14T10:00:00.000Z'))).toBe(true);
  });

  it('compara instantes, não horários locais de fusos diferentes', () => {
    // 22:00 em -03:00 é 01:00 UTC do dia seguinte.
    const excluida = '2026-03-01T22:00:00-03:00';
    expect(estaExpirada(excluida, new Date('2026-04-01T00:59:59Z'))).toBe(false);
    expect(estaExpirada(excluida, new Date('2026-04-01T01:00:00Z'))).toBe(true);
    expect(estaExpirada(excluida, new Date('2026-04-01T10:00:00+09:00'))).toBe(true);
  });

  it('não passa de 30 se o relógio do aparelho foi atrasado', () => {
    expect(diasRestantes(EXCLUIDA, depois(-5))).toBe(30);
  });

  it('nunca expira uma data ilegível', () => {
    expect(estaExpirada('data inválida', depois(100))).toBe(false);
  });
});

describe('textos da lixeira', () => {
  it.each([
    [30, 'Some em 30 dias'],
    [12, 'Some em 12 dias'],
    [2, 'Some em 2 dias'],
    [1, 'Some amanhã'],
    [0, 'Some hoje'],
  ])('%i dia(s) restante(s): "%s"', (dias, texto) => {
    expect(textoDeRestante(dias)).toBe(texto);
  });

  it('conta a partir de uma data fixa, sem depender do relógio', () => {
    const agora = depois(18, 60_000);
    expect(textoDeRestante(diasRestantes(EXCLUIDA, agora))).toBe('Some em 12 dias');
    expect(textoDeRestante(diasRestantes(EXCLUIDA, depois(29, 60_000)))).toBe('Some amanhã');
    expect(textoDeRestante(diasRestantes(EXCLUIDA, depois(30)))).toBe('Some hoje');
  });

  it('mostra a data da exclusão como dd/mm', () => {
    const local = new Date(2026, 3, 3, 12, 0, 0).toISOString();
    expect(textoDeExclusao(local)).toBe('Excluída em 03/04');
  });

  it('data ilegível não quebra a tela', () => {
    expect(textoDeExclusao('lixo')).toBe('Excluída recentemente');
  });
});
