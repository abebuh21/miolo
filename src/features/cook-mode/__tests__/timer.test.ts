import {
  atualizar,
  criarTimer,
  falarRestante,
  formatarDuracaoExtenso,
  formatarRelogio,
  fracaoDecorrida,
  fracaoRestante,
  iniciar,
  mensagemDeFim,
  ORIENTACAO_PADRAO,
  pausar,
  reiniciar,
  retomar,
  textoDeFim,
} from '../timer';

const novo = (seg = 600) => {
  const timer = criarTimer(seg);
  if (!timer) throw new Error('timer inválido');
  return timer;
};

it.each([null, undefined, 0, -5, NaN, Infinity])('trata %p como sem timer', (duracao) => {
  expect(criarTimer(duracao)).toBeNull();
});

it('começa parado, com a duração cheia', () => {
  expect(novo(600)).toEqual({ status: 'parado', duracaoMs: 600_000, restanteMs: 600_000, fimEm: null });
});

it('inicia e atualiza pelo relógio', () => {
  const rodando = iniciar(novo(), 1_000);
  expect(rodando).toMatchObject({ status: 'rodando', fimEm: 601_000 });
  const depois = atualizar(rodando, 31_000);
  expect(depois).toMatchObject({ status: 'rodando', restanteMs: 570_000 });
  expect(fracaoRestante(depois)).toBeCloseTo(0.95);
});

it('pausar e retomar preservam o restante', () => {
  const pausado = pausar(iniciar(novo(), 0), 100_000);
  expect(pausado).toEqual({ status: 'pausado', duracaoMs: 600_000, restanteMs: 500_000, fimEm: null });
  expect(atualizar(pausado, 999_999)).toBe(pausado);

  const retomado = retomar(pausado, 200_000);
  expect(retomado).toMatchObject({ status: 'rodando', fimEm: 700_000 });
  expect(atualizar(retomado, 300_000).restanteMs).toBe(400_000);
});

it('reiniciar volta ao tempo cheio, parado', () => {
  const meio = atualizar(iniciar(novo(), 0), 250_000);
  expect(reiniciar(meio)).toEqual({ status: 'parado', duracaoMs: 600_000, restanteMs: 600_000, fimEm: null });
  expect(reiniciar(pausar(iniciar(novo(), 0), 10_000)).status).toBe('parado');
});

it('termina exatamente no zero e continua terminado', () => {
  const rodando = iniciar(novo(10), 0);
  expect(atualizar(rodando, 9_999)).toMatchObject({ status: 'rodando', restanteMs: 1 });
  const fim = atualizar(rodando, 10_000);
  expect(fim).toMatchObject({ status: 'terminado', restanteMs: 0 });
  expect(atualizar(rodando, 9_999_999)).toMatchObject({ status: 'terminado', restanteMs: 0 });
  expect(atualizar(fim, 99_999_999)).toBe(fim);
  expect(fracaoRestante(fim)).toBe(0);
});

it('não muda quando parado, nem inicia fora de hora', () => {
  const parado = novo();
  expect(atualizar(parado, 123)).toBe(parado);
  expect(pausar(parado, 123)).toBe(parado);
  const rodando = iniciar(parado, 0);
  expect(iniciar(rodando, 50)).toBe(rodando);
  const fim = atualizar(rodando, 700_000);
  expect(iniciar(fim, 800_000)).toBe(fim);
});

it('pausar depois do fim já mostra terminado', () => {
  expect(pausar(iniciar(novo(5), 0), 6_000).status).toBe('terminado');
});

it.each([
  [600_000, '10:00'],
  [599_001, '10:00'],
  [599_000, '09:59'],
  [1_000, '00:01'],
  [1, '00:01'],
  [0, '00:00'],
  [3_599_000, '59:59'],
  [3_600_000, '1:00:00'],
  [3_725_000, '1:02:05'],
  [-50, '00:00'],
])('mostra %p ms como %s', (ms, esperado) => {
  expect(formatarRelogio(ms)).toBe(esperado);
});

it.each([
  [90, '1 minuto e 30 segundos'],
  [600, '10 minutos'],
  [3600, '1 hora'],
  [1, '1 segundo'],
  [45, '45 segundos'],
  [3661, '1 hora, 1 minuto e 1 segundo'],
  [7200, '2 horas'],
])('escreve %p s por extenso: %s', (segundos, esperado) => {
  expect(formatarDuracaoExtenso(segundos)).toBe(esperado);
});

it('fala o que resta, no singular e no plural', () => {
  expect(falarRestante(570_000)).toBe('9 minutos e 30 segundos restantes');
  expect(falarRestante(60_000)).toBe('1 minuto restante');
  expect(falarRestante(500)).toBe('1 segundo restante');
});

it('escreve o fim do tempo', () => {
  expect(textoDeFim(600)).toBe('os 10 minutos acabaram');
  expect(textoDeFim(60)).toBe('o 1 minuto acabou');
  expect(mensagemDeFim(600)).toBe(`Os 10 minutos acabaram. ${ORIENTACAO_PADRAO}`);
  expect(mensagemDeFim(600, 'Confira a massa.')).toBe('Os 10 minutos acabaram. Confira a massa.');
});

describe('fracaoDecorrida', () => {
  it('começa em 0, cresce com o tempo e chega a 1', () => {
    const parado = criarTimer(100)!;
    expect(fracaoDecorrida(parado)).toBe(0);
    const rodando = iniciar(parado, 0);
    expect(fracaoDecorrida(atualizar(rodando, 25_000))).toBeCloseTo(0.25);
    expect(fracaoDecorrida(atualizar(rodando, 100_000))).toBe(1);
  });
});
