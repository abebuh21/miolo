import * as Notifications from 'expo-notifications';

import {
  agendarFim,
  cancelar,
  cancelarTudo,
  configurarNotificacoes,
  pedirPermissao,
} from '../timer-notifications';

jest.mock('expo-notifications', () => ({
  setNotificationHandler: jest.fn(),
  setNotificationChannelAsync: jest.fn(async () => null),
  getPermissionsAsync: jest.fn(),
  requestPermissionsAsync: jest.fn(),
  scheduleNotificationAsync: jest.fn(),
  cancelScheduledNotificationAsync: jest.fn(async () => undefined),
  dismissAllNotificationsAsync: jest.fn(async () => undefined),
  AndroidImportance: { HIGH: 5 },
  SchedulableTriggerInputTypes: { TIME_INTERVAL: 'timeInterval' },
}));

const mock = jest.mocked(Notifications);

beforeEach(async () => {
  await cancelarTudo();
  jest.clearAllMocks();
  jest.spyOn(console, 'warn').mockImplementation(() => {});
});

it('configura o handler uma única vez, mostrando e tocando em primeiro plano', async () => {
  await configurarNotificacoes();
  await configurarNotificacoes();
  expect(mock.setNotificationHandler).toHaveBeenCalledTimes(1);
  const handler = mock.setNotificationHandler.mock.calls[0][0];
  expect(await handler?.handleNotification({} as never)).toMatchObject({
    shouldShowBanner: true,
    shouldPlaySound: true,
  });
});

describe('permissão', () => {
  it('não pergunta de novo se já foi concedida', async () => {
    mock.getPermissionsAsync.mockResolvedValue({ granted: true, canAskAgain: true } as never);
    expect(await pedirPermissao()).toBe(true);
    expect(mock.requestPermissionsAsync).not.toHaveBeenCalled();
  });

  it('pergunta quando ainda dá', async () => {
    mock.getPermissionsAsync.mockResolvedValue({ granted: false, canAskAgain: true } as never);
    mock.requestPermissionsAsync.mockResolvedValue({ granted: true } as never);
    expect(await pedirPermissao()).toBe(true);
  });

  it('não insiste depois de negada', async () => {
    mock.getPermissionsAsync.mockResolvedValue({ granted: false, canAskAgain: false } as never);
    expect(await pedirPermissao()).toBe(false);
    expect(mock.requestPermissionsAsync).not.toHaveBeenCalled();
  });

  it('trata erro como permissão negada', async () => {
    mock.getPermissionsAsync.mockRejectedValue(new Error('sem suporte'));
    expect(await pedirPermissao()).toBe(false);
  });
});

describe('agendamento', () => {
  it('agenda no canal do timer com o título e o corpo', async () => {
    mock.scheduleNotificationAsync.mockResolvedValue('abc');
    const id = await agendarFim({ segundos: 9.2, titulo: 'Tempo!', corpo: 'Sove: os 10 minutos acabaram.' });
    expect(id).toBe('abc');
    expect(mock.scheduleNotificationAsync).toHaveBeenCalledWith({
      content: { title: 'Tempo!', body: 'Sove: os 10 minutos acabaram.', sound: 'default' },
      trigger: { type: 'timeInterval', seconds: 10, channelId: 'timer' },
    });
  });

  it('devolve null em vez de quebrar', async () => {
    mock.scheduleNotificationAsync.mockRejectedValue(new Error('web'));
    expect(await agendarFim({ segundos: 5, titulo: 'a', corpo: 'b' })).toBeNull();
  });

  it('cancela só o que agendou e limpa a bandeja', async () => {
    mock.scheduleNotificationAsync.mockResolvedValueOnce('um').mockResolvedValueOnce('dois');
    await agendarFim({ segundos: 5, titulo: 'a', corpo: 'b' });
    await agendarFim({ segundos: 5, titulo: 'a', corpo: 'b' });
    await cancelar('um');
    expect(mock.cancelScheduledNotificationAsync).toHaveBeenCalledWith('um');
    await cancelarTudo();
    expect(mock.cancelScheduledNotificationAsync).toHaveBeenCalledWith('dois');
    expect(mock.cancelScheduledNotificationAsync).toHaveBeenCalledTimes(2);
    expect(mock.dismissAllNotificationsAsync).toHaveBeenCalled();
  });

  it('falha ao cancelar não derruba nada', async () => {
    mock.cancelScheduledNotificationAsync.mockRejectedValueOnce(new Error('x'));
    await expect(cancelar('qualquer')).resolves.toBeUndefined();
    await expect(cancelar(null)).resolves.toBeUndefined();
  });
});
