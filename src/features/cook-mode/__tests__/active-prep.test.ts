import { AccessibilityInfo, AppState, type AppStateStatus } from 'react-native';

import { limparMarcacoes } from '@/features/bench/use-checklist';

import {
  assinarRelogio,
  assinarVisao,
  avancarPreparo,
  comecarPreparo,
  concluirPreparo,
  encerrarPreparo,
  iniciarTimerDoPasso,
  lerTimer,
  lerVisao,
  minimizarPreparo,
  obterPreparo,
  pausarTimerDoPasso,
  reiniciarTimerDoPasso,
  retomarPreparo,
  voltarPreparo,
} from '../active-prep';
import type { EntradaDoPreparo } from '../active-state';
import { avisarFimDoTempo, cancelarAviso } from '../timer-feedback';
import {
  agendarFim,
  cancelar,
  cancelarTudo,
  pedirPermissao,
} from '../timer-notifications';

jest.mock('../timer-notifications', () => ({
  agendarFim: jest.fn(),
  cancelar: jest.fn(async () => undefined),
  cancelarTudo: jest.fn(async () => undefined),
  configurarNotificacoes: jest.fn(async () => undefined),
  pedirPermissao: jest.fn(),
}));
jest.mock('../timer-feedback', () => ({ avisarFimDoTempo: jest.fn(), cancelarAviso: jest.fn() }));
jest.mock('@/features/bench/use-checklist', () => ({ limparMarcacoes: jest.fn() }));

const entrada: EntradaDoPreparo = {
  receitaId: 7,
  titulo: 'Pão de leite macio',
  quantidade: '16',
  versaoDaReceita: 'v1',
  passos: [
    { id: 1, titulo: 'Misture', duracaoSeg: null },
    { id: 2, titulo: 'Sove', duracaoSeg: 10 },
    { id: 3, titulo: 'Asse', duracaoSeg: 60 },
  ],
};

let mudarEstadoDoApp: (estado: AppStateStatus) => void = () => {};

/** Começa o preparo e chega ao segundo passo, o de 10 segundos. */
function noPassoComTimer() {
  comecarPreparo(entrada);
  avancarPreparo();
}

const esperar = (ms = 0) => jest.advanceTimersByTimeAsync(ms);

beforeEach(() => {
  jest.useFakeTimers({ now: 1_700_000_000_000 });
  encerrarPreparo();
  jest.clearAllMocks();
  jest.mocked(pedirPermissao).mockResolvedValue(true);
  jest.mocked(agendarFim).mockResolvedValue('aviso-1');
  jest.spyOn(AccessibilityInfo, 'announceForAccessibility').mockImplementation(() => {});
  jest.spyOn(AppState, 'addEventListener').mockImplementation(((
    _tipo: string,
    ouvinte: (estado: AppStateStatus) => void,
  ) => {
    mudarEstadoDoApp = ouvinte;
    return { remove: jest.fn() };
  }) as never);
});

afterEach(() => {
  encerrarPreparo();
  jest.useRealTimers();
});

describe('um preparo por vez', () => {
  it('o segundo não substitui o primeiro', () => {
    expect(comecarPreparo(entrada)).toBe(true);
    expect(comecarPreparo({ ...entrada, receitaId: 8, titulo: 'Bolo' })).toBe(false);

    expect(obterPreparo()?.receitaId).toBe(7);
  });

  it('depois de encerrar, outro pode começar', () => {
    comecarPreparo(entrada);
    encerrarPreparo();

    expect(comecarPreparo({ ...entrada, receitaId: 8 })).toBe(true);
    expect(obterPreparo()?.receitaId).toBe(8);
  });
});

describe('leituras', () => {
  it('o relógio muda a cada tique e a visão estável não', async () => {
    noPassoComTimer();
    const aoMudarAVisao = jest.fn();
    const aoMudarORelogio = jest.fn();
    const sair = [assinarVisao(aoMudarAVisao), assinarRelogio(aoMudarORelogio)];
    const antes = lerVisao();

    iniciarTimerDoPasso();
    await esperar(3000);

    expect(lerVisao()).toBe(antes);
    expect(aoMudarAVisao).not.toHaveBeenCalled();
    expect(aoMudarORelogio.mock.calls.length).toBeGreaterThan(8);
    sair.forEach((fn) => fn());
  });

  it('a visão muda ao trocar de passo e ao minimizar', () => {
    comecarPreparo(entrada);
    const aoMudar = jest.fn();
    const sair = assinarVisao(aoMudar);

    avancarPreparo();
    minimizarPreparo();

    expect(aoMudar).toHaveBeenCalledTimes(2);
    expect(lerVisao()).toMatchObject({ indice: 1, minimizado: true, titulo: 'Pão de leite macio' });
    sair();
  });

  it('sem preparo, a visão e o timer são nulos', () => {
    expect(lerVisao()).toBeNull();
    expect(lerTimer()).toBeNull();
  });
});

describe('o timer por horário', () => {
  it('conta pelo horário de término, a cada 250 ms', async () => {
    noPassoComTimer();
    iniciarTimerDoPasso();
    await esperar(3000);

    expect(lerTimer()).toMatchObject({ status: 'rodando', restanteMs: 7000 });
  });

  it('termina no horário certo e toca o alarme uma vez', async () => {
    noPassoComTimer();
    iniciarTimerDoPasso();
    await esperar(9750);
    expect(lerTimer()?.status).toBe('rodando');
    expect(avisarFimDoTempo).not.toHaveBeenCalled();

    await esperar(250);
    expect(lerTimer()).toMatchObject({ status: 'terminado', restanteMs: 0 });
    expect(avisarFimDoTempo).toHaveBeenCalledTimes(1);
    expect(AccessibilityInfo.announceForAccessibility).toHaveBeenCalledWith('Tempo!');

    await esperar(5000);
    expect(avisarFimDoTempo).toHaveBeenCalledTimes(1);
  });

  it('o intervalo só existe enquanto o timer roda', async () => {
    noPassoComTimer();
    expect(jest.getTimerCount()).toBe(0);

    iniciarTimerDoPasso();
    expect(jest.getTimerCount()).toBe(1);

    pausarTimerDoPasso();
    expect(jest.getTimerCount()).toBe(0);

    iniciarTimerDoPasso();
    await esperar(10_000);
    expect(jest.getTimerCount()).toBe(0);
  });

  it('pausa guardando o que falta e retoma de onde parou', async () => {
    noPassoComTimer();
    iniciarTimerDoPasso();
    await esperar(4000);

    pausarTimerDoPasso();
    expect(lerTimer()).toMatchObject({ status: 'pausado', restanteMs: 6000 });
    expect(AccessibilityInfo.announceForAccessibility).toHaveBeenCalledWith(
      'Timer pausado. 6 segundos restantes',
    );

    await esperar(20_000);
    expect(lerTimer()?.restanteMs).toBe(6000);

    iniciarTimerDoPasso();
    expect(AccessibilityInfo.announceForAccessibility).toHaveBeenCalledWith('Timer retomado');
    await esperar(6000);
    expect(lerTimer()?.status).toBe('terminado');
  });

  it('reiniciar volta ao tempo inteiro, parado', async () => {
    noPassoComTimer();
    iniciarTimerDoPasso();
    await esperar(4000);

    reiniciarTimerDoPasso();
    expect(lerTimer()).toMatchObject({ status: 'parado', restanteMs: 10_000, fimEm: null });
    expect(AccessibilityInfo.announceForAccessibility).toHaveBeenCalledWith('Timer reiniciado');
  });

  it('passo sem timer não faz nada ao tocar em Play', () => {
    comecarPreparo(entrada);
    iniciarTimerDoPasso();

    expect(lerTimer()).toBeNull();
    expect(pedirPermissao).not.toHaveBeenCalled();
  });
});

describe('voltar do segundo plano', () => {
  it('recalcula o que falta pelo horário', () => {
    noPassoComTimer();
    iniciarTimerDoPasso();

    jest.setSystemTime(Date.now() + 4000);
    mudarEstadoDoApp('active');

    expect(lerTimer()).toMatchObject({ status: 'rodando', restanteMs: 6000 });
  });

  it('se acabou há pouco, toca o alarme', () => {
    noPassoComTimer();
    iniciarTimerDoPasso();

    jest.setSystemTime(Date.now() + 10_000 + 5000);
    mudarEstadoDoApp('active');

    expect(lerTimer()?.status).toBe('terminado');
    expect(avisarFimDoTempo).toHaveBeenCalledTimes(1);
  });

  it('se acabou há mais de 10 s, só anuncia: a notificação já avisou', () => {
    noPassoComTimer();
    iniciarTimerDoPasso();

    jest.setSystemTime(Date.now() + 10_000 + 11_000);
    mudarEstadoDoApp('active');

    expect(lerTimer()?.status).toBe('terminado');
    expect(avisarFimDoTempo).not.toHaveBeenCalled();
    expect(AccessibilityInfo.announceForAccessibility).toHaveBeenCalledWith('Tempo!');
  });

  it('ignora outros estados do app', () => {
    noPassoComTimer();
    iniciarTimerDoPasso();

    jest.setSystemTime(Date.now() + 4000);
    mudarEstadoDoApp('background');

    expect(lerTimer()?.restanteMs).toBe(10_000);
  });
});

describe('a notificação do fim do passo', () => {
  it('é agendada no Play, pedindo a permissão antes', async () => {
    noPassoComTimer();
    iniciarTimerDoPasso();
    await esperar();

    expect(pedirPermissao).toHaveBeenCalledTimes(1);
    expect(agendarFim).toHaveBeenCalledWith({
      segundos: 10,
      titulo: 'Tempo!',
      corpo: 'Sove: os 10 segundos acabaram.',
    });
    expect(obterPreparo()?.notificacaoId).toBe('aviso-1');
  });

  it('minimizar não cancela nada: o timer segue e o alarme toca com o app em outra tela', async () => {
    noPassoComTimer();
    iniciarTimerDoPasso();
    await esperar();
    jest.clearAllMocks();

    minimizarPreparo();
    await esperar(5000);

    expect(cancelarTudo).not.toHaveBeenCalled();
    expect(cancelar).not.toHaveBeenCalled();
    expect(cancelarAviso).not.toHaveBeenCalled();
    expect(obterPreparo()).toMatchObject({ minimizado: true, notificacaoId: 'aviso-1' });
    expect(lerTimer()?.restanteMs).toBe(5000);

    await esperar(5000);
    expect(lerTimer()?.status).toBe('terminado');
    expect(avisarFimDoTempo).toHaveBeenCalledTimes(1);
  });

  it.each([
    ['trocar de passo', () => avancarPreparo()],
    ['voltar de passo', () => voltarPreparo()],
    ['pausar', () => pausarTimerDoPasso()],
    ['reiniciar', () => reiniciarTimerDoPasso()],
    ['encerrar', () => encerrarPreparo()],
    ['concluir', () => concluirPreparo()],
  ])('é cancelada, com o alarme, ao %s', async (_nome, acao) => {
    noPassoComTimer();
    iniciarTimerDoPasso();
    await esperar();
    jest.clearAllMocks();

    acao();

    expect(cancelarTudo).toHaveBeenCalledTimes(1);
    expect(cancelarAviso).toHaveBeenCalled();
  });

  it('o passo novo começa parado, sem aviso agendado', async () => {
    noPassoComTimer();
    iniciarTimerDoPasso();
    await esperar();

    avancarPreparo();

    expect(lerTimer()).toMatchObject({ status: 'parado', restanteMs: 60_000, fimEm: null });
    expect(obterPreparo()?.notificacaoId).toBeNull();
    expect(jest.getTimerCount()).toBe(0);
  });

  it('pausar antes de a permissão responder cancela o agendamento', async () => {
    let responder: (permitida: boolean) => void = () => {};
    jest.mocked(pedirPermissao).mockReturnValueOnce(new Promise((resolve) => (responder = resolve)));
    noPassoComTimer();

    iniciarTimerDoPasso();
    pausarTimerDoPasso();
    responder(true);
    await esperar();

    expect(agendarFim).not.toHaveBeenCalled();
  });

  it('pausar enquanto o aviso é agendado cancela o aviso que ficou para trás', async () => {
    let agendado: (id: string) => void = () => {};
    jest.mocked(agendarFim).mockReturnValueOnce(new Promise((resolve) => (agendado = resolve)));
    noPassoComTimer();

    iniciarTimerDoPasso();
    await esperar();
    pausarTimerDoPasso();
    agendado('aviso-velho');
    await esperar();

    expect(cancelar).toHaveBeenCalledWith('aviso-velho');
    expect(obterPreparo()?.notificacaoId).toBeNull();
  });
});

describe('notificações desligadas', () => {
  it('o timer funciona, o aviso fica registrado uma vez por preparo', async () => {
    jest.mocked(pedirPermissao).mockResolvedValue(false);
    noPassoComTimer();

    iniciarTimerDoPasso();
    await esperar();
    expect(agendarFim).not.toHaveBeenCalled();
    expect(lerTimer()?.status).toBe('rodando');
    expect(lerVisao()?.avisoSemNotificacaoNoPasso).toBe(1);

    avancarPreparo();
    iniciarTimerDoPasso();
    await esperar();
    expect(lerVisao()?.avisoSemNotificacaoNoPasso).toBe(1);
  });
});

describe('retomar', () => {
  it('abre a tela do preparo e silencia o alarme', () => {
    noPassoComTimer();
    minimizarPreparo();
    jest.clearAllMocks();

    retomarPreparo();

    expect(obterPreparo()?.minimizado).toBe(false);
    expect(cancelarAviso).toHaveBeenCalled();
  });

  it('mostra o passo e o relógio certos depois de um tempo minimizado', async () => {
    noPassoComTimer();
    iniciarTimerDoPasso();
    minimizarPreparo();
    await esperar(3000);

    retomarPreparo();

    expect(lerVisao()).toMatchObject({ indice: 1, minimizado: false });
    expect(lerTimer()).toMatchObject({ status: 'rodando', restanteMs: 7000 });
  });
});

describe('encerrar e concluir', () => {
  it('encerrar limpa o estado, avisa as telas e zera a lista de ingredientes', () => {
    noPassoComTimer();
    const aoMudar = jest.fn();
    const sair = assinarVisao(aoMudar);

    encerrarPreparo();

    expect(obterPreparo()).toBeNull();
    expect(lerVisao()).toBeNull();
    expect(lerTimer()).toBeNull();
    expect(aoMudar).toHaveBeenCalledTimes(1);
    expect(limparMarcacoes).toHaveBeenCalledWith(7);
    expect(cancelarTudo).toHaveBeenCalled();
    expect(cancelarAviso).toHaveBeenCalled();
    sair();
  });

  it('encerrar sem preparo não faz nada', () => {
    encerrarPreparo();

    expect(cancelarTudo).not.toHaveBeenCalled();
    expect(limparMarcacoes).not.toHaveBeenCalled();
  });

  it('avançar no último passo só avisa que concluiu; concluir devolve os dados e limpa', async () => {
    comecarPreparo(entrada);
    expect(avancarPreparo()).toBe(false);
    expect(avancarPreparo()).toBe(false);
    expect(avancarPreparo()).toBe(true);
    expect(obterPreparo()?.indice).toBe(2);

    await esperar(95_000);
    expect(concluirPreparo()).toEqual({ receitaId: 7, quantidade: '16', duracaoSeg: 95 });
    expect(obterPreparo()).toBeNull();
    expect(limparMarcacoes).toHaveBeenCalledWith(7);
  });

  it('concluir sem preparo devolve nulo', () => {
    expect(concluirPreparo()).toBeNull();
  });

  it('o timer rodando para de contar ao encerrar', async () => {
    noPassoComTimer();
    iniciarTimerDoPasso();

    encerrarPreparo();
    await esperar(20_000);

    expect(jest.getTimerCount()).toBe(0);
    expect(avisarFimDoTempo).not.toHaveBeenCalled();
  });
});
