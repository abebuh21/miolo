/**
 * @jest-environment node
 */
import { criarAgendador, ESTADO_INICIAL, type EstadoDaSincronizacao } from '../agendador';
import { textoDaSituacao, textoForaDoLimite, tomDaSituacao } from '../textos';

const RESUMO = { baixadas: 0, enviadas: 0, apagadas: 0, ignoradas: 0, foraDoLimite: 2 };
const MINUTO = 60_000;

const passar = (ms: number) => jest.advanceTimersByTimeAsync(ms);

function montar() {
  const executar = jest.fn(async (_cancelado: () => boolean) => RESUMO);
  let voltar = () => {};
  let editar = () => {};
  const deixarDeOuvir = jest.fn();
  const aoEncerrarSessao = jest.fn();
  let estado: EstadoDaSincronizacao = ESTADO_INICIAL;
  const agendador = criarAgendador({
    executar,
    lerUltima: async () => null,
    aoVoltarAoPrimeiroPlano: (ouvinte) => ((voltar = ouvinte), deixarDeOuvir),
    aoEditar: (ouvinte) => ((editar = ouvinte), deixarDeOuvir),
    aoMudarEstado: (novo) => (estado = novo),
    aoEncerrarSessao,
  });
  return {
    agendador,
    executar,
    deixarDeOuvir,
    aoEncerrarSessao,
    voltar: () => voltar(),
    editar: () => editar(),
    estado: () => estado,
  };
}

/** Um ciclo que só termina quando o teste manda. */
function preso(executar: ReturnType<typeof montar>['executar']) {
  let soltar = () => {};
  executar.mockImplementationOnce(
    () => new Promise((resolver) => (soltar = () => resolver(RESUMO))),
  );
  return () => soltar();
}

const falha = (code: string) => Object.assign(new Error('x'), { code });

beforeEach(() => {
  jest.useFakeTimers();
  jest.spyOn(console, 'warn').mockImplementation(() => {});
});

afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
});

it('roda ao iniciar e guarda o resultado', async () => {
  const { agendador, executar, estado } = montar();

  agendador.iniciar();
  await passar(0);

  expect(executar).toHaveBeenCalledTimes(1);
  expect(estado()).toMatchObject({ situacao: 'ociosa', foraDoLimite: 2 });
  expect(estado().ultima).not.toBeNull();
});

it('junta várias edições numa só subida', async () => {
  const { agendador, executar, editar } = montar();
  agendador.iniciar();
  await passar(0);

  for (let i = 0; i < 3; i++) {
    editar();
    await passar(10_000);
  }
  expect(executar).toHaveBeenCalledTimes(1);
  await passar(10_000);

  expect(executar).toHaveBeenCalledTimes(2);
});

it('ao voltar ao primeiro plano, respeita o intervalo mínimo', async () => {
  const { agendador, executar, voltar } = montar();
  agendador.iniciar();
  await passar(0);

  await passar(59_000);
  voltar();
  await passar(0);
  expect(executar).toHaveBeenCalledTimes(1);

  await passar(1000);
  voltar();
  await passar(0);
  expect(executar).toHaveBeenCalledTimes(2);
});

it('outra falha também é repetida sozinha, com a tela em erro', async () => {
  const { agendador, executar, estado } = montar();
  executar.mockRejectedValueOnce(falha('internal'));
  agendador.iniciar();
  await passar(0);
  expect(estado().situacao).toBe('erro');

  await passar(2 * MINUTO);

  expect(executar).toHaveBeenCalledTimes(2);
  expect(estado().situacao).toBe('ociosa');
});

it('gatilhos durante um ciclo viram um único ciclo extra', async () => {
  const { agendador, executar, editar, voltar } = montar();
  const soltar = preso(executar);
  agendador.iniciar();

  editar();
  await passar(20_000);
  await passar(MINUTO);
  voltar();
  expect(executar).toHaveBeenCalledTimes(1);

  soltar();
  await passar(0);
  expect(executar).toHaveBeenCalledTimes(2);
});

it('sem rede, espera cada vez mais e zera ao dar certo', async () => {
  const { agendador, executar, estado, editar } = montar();
  executar.mockRejectedValue(falha('unavailable'));
  agendador.iniciar();
  await passar(0);
  expect(estado().situacao).toBe('semConexao');

  for (const [i, minutos] of [2, 4, 8, 15, 15].entries()) {
    await passar(minutos * MINUTO - 1);
    expect(executar).toHaveBeenCalledTimes(i + 1);
    await passar(1);
    expect(executar).toHaveBeenCalledTimes(i + 2);
  }

  executar.mockResolvedValue(RESUMO);
  await passar(15 * MINUTO);
  expect(estado().situacao).toBe('ociosa');

  executar.mockRejectedValueOnce(falha('unavailable'));
  editar();
  await passar(20_000);
  const chamadas = executar.mock.calls.length;
  await passar(2 * MINUTO);
  expect(executar).toHaveBeenCalledTimes(chamadas + 1);
});

it('permission-denied não é repetido sozinho', async () => {
  const { agendador, executar, estado, editar } = montar();
  let recusar = () => {};
  executar.mockImplementationOnce(
    () => new Promise((_, rejeitar) => (recusar = () => rejeitar(falha('permission-denied')))),
  );
  agendador.iniciar();
  editar();
  await passar(20_000);

  recusar();
  await passar(60 * MINUTO);

  expect(executar).toHaveBeenCalledTimes(1);
  expect(estado().situacao).toBe('erro');
  expect(console.warn).toHaveBeenCalledWith(expect.any(String), { code: 'permission-denied' });
});

it('parar cancela o agendado e o ciclo em andamento', async () => {
  const { agendador, executar, editar, voltar, deixarDeOuvir } = montar();
  const soltar = preso(executar);
  agendador.iniciar();
  editar();

  agendador.parar();
  const cancelado = executar.mock.calls[0][0];
  expect(cancelado()).toBe(true);
  soltar();
  await passar(60 * MINUTO);
  voltar();

  expect(executar).toHaveBeenCalledTimes(1);
  expect(deixarDeOuvir).toHaveBeenCalledTimes(2);
});

it('o texto da tela não mostra códigos', () => {
  const agora = new Date(2026, 0, 10, 18);
  const ultima = new Date(2026, 0, 10, 14, 32).toISOString();
  const texto = (situacao: EstadoDaSincronizacao['situacao'], quando: string | null = ultima) =>
    textoDaSituacao({ situacao, ultima: quando }, agora);

  expect(texto('ociosa')).toBe('Sincronizado às 14:32');
  expect(texto('ociosa', new Date(2026, 0, 9, 8, 5).toISOString())).toBe(
    'Sincronizado em 09/01 às 08:05',
  );
  expect(texto('ociosa', null)).toBe('Ainda não sincronizado.');
  expect(texto('sincronizando')).toBe('Sincronizando...');
  expect(texto('semConexao')).toBe('Sem conexão. Tentaremos de novo.');
  expect(texto('erro')).toBe('Não foi possível sincronizar. Tentaremos de novo.');
  expect(textoForaDoLimite(1)).toMatch(/^1 receita ficou /);
  expect(textoForaDoLimite(3)).toMatch(/^3 receitas ficaram /);
});

it('a nuvem fica verde só quando está tudo sincronizado', () => {
  const tom = (mudanca: Partial<EstadoDaSincronizacao>) =>
    tomDaSituacao({ ...ESTADO_INICIAL, ultima: '2026-01-10T14:32:00.000Z', ...mudanca });

  expect(tom({})).toBe('boa');
  expect(tom({ situacao: 'erro' })).toBe('ruim');
  expect(tom({ situacao: 'semConexao' })).toBe('ruim');
  expect(tom({ foraDoLimite: 1 })).toBe('ruim');
  expect(tom({ situacao: 'sincronizando' })).toBe('neutra');
  expect(tom({ ultima: null })).toBe('neutra');
});

it.each([
  'auth/user-not-found',
  'auth/user-token-expired',
  'auth/user-disabled',
  'auth/no-current-user',
  'unauthenticated',
])('com a conta encerrada (%s), avisa uma vez e não tenta de novo', async (codigo) => {
  const { agendador, executar, editar, voltar, aoEncerrarSessao } = montar();
  executar.mockRejectedValue(falha(codigo));

  agendador.iniciar();
  await passar(0);
  editar();
  voltar();
  await passar(60 * MINUTO);

  expect(executar).toHaveBeenCalledTimes(1);
  expect(aoEncerrarSessao).toHaveBeenCalledTimes(1);
});
