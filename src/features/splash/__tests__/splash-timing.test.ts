import {
  DURACAO_MAXIMA_MS,
  DURACAO_MINIMA_MS,
  DURACAO_MINIMA_SEM_ANIMACAO_MS,
  duracaoMinima,
  esperaAteSair,
  instanteDeSaida,
} from '../splash-timing';

const inicio = 10_000;

describe('instanteDeSaida', () => {
  it('espera o mínimo quando tudo fica pronto cedo', () => {
    expect(instanteDeSaida({ inicio, pronto: inicio + 200 })).toBe(inicio + DURACAO_MINIMA_MS);
  });

  it('sai assim que fica pronto, se já passou do mínimo', () => {
    const pronto = inicio + DURACAO_MINIMA_MS + 500;
    expect(instanteDeSaida({ inicio, pronto })).toBe(pronto);
  });

  it('sai no máximo quando nunca fica pronto', () => {
    expect(instanteDeSaida({ inicio, pronto: null })).toBe(inicio + DURACAO_MAXIMA_MS);
  });

  it('sai no máximo quando fica pronto depois dele', () => {
    expect(instanteDeSaida({ inicio, pronto: inicio + 9000 })).toBe(inicio + DURACAO_MAXIMA_MS);
  });

  it('respeita os limites exatos', () => {
    expect(instanteDeSaida({ inicio, pronto: inicio + DURACAO_MINIMA_MS })).toBe(
      inicio + DURACAO_MINIMA_MS,
    );
    expect(instanteDeSaida({ inicio, pronto: inicio + DURACAO_MAXIMA_MS })).toBe(
      inicio + DURACAO_MAXIMA_MS,
    );
  });

  it('aceita mínimo e máximo próprios', () => {
    expect(instanteDeSaida({ inicio, pronto: inicio, minimo: 1200, maximo: 4000 })).toBe(
      inicio + 1200,
    );
  });

  it('nunca passa do máximo, mesmo com um mínimo maior que ele', () => {
    expect(instanteDeSaida({ inicio, pronto: inicio, minimo: 5000, maximo: 4000 })).toBe(
      inicio + 4000,
    );
  });
});

describe('esperaAteSair', () => {
  it('conta o que falta a partir de agora', () => {
    expect(esperaAteSair({ inicio, pronto: inicio + 100, agora: inicio + 1000 })).toBe(
      DURACAO_MINIMA_MS - 1000,
    );
  });

  it('é zero quando o momento já passou', () => {
    expect(esperaAteSair({ inicio, pronto: null, agora: inicio + 9999 })).toBe(0);
  });

  it('usa o máximo quando o banco nunca responde', () => {
    expect(esperaAteSair({ inicio, pronto: null, agora: inicio })).toBe(DURACAO_MAXIMA_MS);
  });
});

describe('duracaoMinima', () => {
  it('é curta com "reduzir movimento"', () => {
    expect(duracaoMinima(true)).toBe(DURACAO_MINIMA_SEM_ANIMACAO_MS);
    expect(duracaoMinima(false)).toBe(DURACAO_MINIMA_MS);
  });
});
