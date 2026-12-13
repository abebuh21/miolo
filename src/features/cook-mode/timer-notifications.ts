import { requireOptionalNativeModule } from 'expo';
import { Platform } from 'react-native';

import { registrarAviso } from '@/lib/log';

type Modulo = typeof import('expo-notifications');

const CANAL = 'timer';

/**
 * Na web não há notificação agendada. No Android, o Expo Go e builds antigos não trazem o módulo nativo
 * que a biblioteca exige ao carregar. Nesses casos o timer funciona só dentro do app.
 */
const semSuporte =
  Platform.OS === 'web' ||
  (Platform.OS === 'android' && !requireOptionalNativeModule('ExpoTopicSubscriptionModule'));

let modulo: Modulo | null | undefined;

/** Carrega sob demanda: se o app instalado não trouxer o módulo nativo, o timer segue sem notificação. */
function carregar(): Modulo | null {
  if (semSuporte) return null;
  if (modulo === undefined) {
    try {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      modulo = require('expo-notifications') as Modulo;
    } catch (erro) {
      registrarAviso('Notificações indisponíveis neste app.', erro);
      modulo = null;
    }
  }
  return modulo;
}

let configurado = false;
/** Ids agendados por aqui, para nunca cancelar notificações de outra origem. */
const agendadas = new Set<string>();

/** Chamar ao abrir o preparo: mostra e toca a notificação com o app aberto e cria o canal do Android. */
export async function configurarNotificacoes(): Promise<void> {
  if (configurado || semSuporte) return;
  configurado = true;

  try {
    const Notifications = carregar();
    if (!Notifications) return;
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowBanner: true,
        shouldShowList: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
      }),
    });

    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync(CANAL, {
        name: 'Timers de preparo',
        importance: Notifications.AndroidImportance.HIGH,
        sound: 'default',
        vibrationPattern: [0, 400, 200, 400],
      });
    }
  } catch (erro) {
    registrarAviso('Não foi possível configurar as notificações.', erro);
  }
}

/** Só deve ser chamada no primeiro Play. Devolve se o app pode notificar. */
export async function pedirPermissao(): Promise<boolean> {
  if (semSuporte) return false;
  try {
    const Notifications = carregar();
    if (!Notifications) return false;
    const atual = await Notifications.getPermissionsAsync();
    if (atual.granted) return true;
    if (!atual.canAskAgain) return false;
    return (await Notifications.requestPermissionsAsync()).granted;
  } catch (erro) {
    registrarAviso('Não foi possível pedir permissão para notificar.', erro);
    return false;
  }
}

type Agendamento = {
  segundos: number;
  titulo: string;
  corpo: string;
};

/** Devolve o id da notificação, ou `null` se não deu para agendar. */
export async function agendarFim({ segundos, titulo, corpo }: Agendamento): Promise<string | null> {
  if (semSuporte) return null;
  try {
    const Notifications = carregar();
    if (!Notifications) return null;
    const id = await Notifications.scheduleNotificationAsync({
      content: { title: titulo, body: corpo, sound: 'default' },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: Math.max(Math.ceil(segundos), 1),
        channelId: CANAL,
      },
    });
    agendadas.add(id);
    return id;
  } catch (erro) {
    registrarAviso('Não foi possível agendar o aviso do timer.', erro);
    return null;
  }
}

export async function cancelar(id: string | null): Promise<void> {
  if (!id || semSuporte) return;
  agendadas.delete(id);
  try {
    const Notifications = carregar();
    if (!Notifications) return;
    await Notifications.cancelScheduledNotificationAsync(id);
  } catch (erro) {
    registrarAviso('Não foi possível cancelar o aviso do timer.', erro);
  }
}

/** Cancela o que está agendado e tira da bandeja o aviso que já chegou. */
export async function cancelarTudo(): Promise<void> {
  const ids = [...agendadas];
  agendadas.clear();
  if (semSuporte) return;
  try {
    const Notifications = carregar();
    if (!Notifications) return;
    await Promise.all(ids.map((id) => Notifications.cancelScheduledNotificationAsync(id)));
    await Notifications.dismissAllNotificationsAsync();
  } catch (erro) {
    registrarAviso('Não foi possível cancelar os avisos do timer.', erro);
  }
}
