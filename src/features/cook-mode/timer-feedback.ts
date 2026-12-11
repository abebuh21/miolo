import {
  type AudioPlayer,
  createAudioPlayer,
  setAudioModeAsync,
} from "expo-audio";
import * as Haptics from "expo-haptics";
import { Platform, Vibration } from "react-native";

/** Pulsos longos, com pausa curta entre eles. No Android o padrão repete sozinho. */
const PADRAO = [0, 700, 300, 700, 300, 700, 600];
/** Um pouco mais que o toque, que dura 3 s, para ele recomeçar sem sobrepor. */
const REPETICAO_DO_TOQUE_MS = 3200;
const REPETICAO_TATIL_MS = 1500;
/** O alarme dura até a pessoa agir, mas não passa disso se ela largar o celular. */
const ALARME_MAXIMO_MS = 60_000;

let player: AudioPlayer | null = null;
let timers: ReturnType<typeof setInterval>[] = [];
let limite: ReturnType<typeof setTimeout> | null = null;

function pararAlarme() {
  timers.forEach(clearInterval);
  timers = [];
  if (limite) clearTimeout(limite);
  limite = null;
  try {
    player?.pause();
    player?.remove();
  } catch {}
  player = null;
}

function tocarUmaVez() {
  try {
    void player?.seekTo(0);
    player?.play();
  } catch {}
}

async function iniciarToque() {
  try {
    await setAudioModeAsync({ playsInSilentMode: true });
    if (!limite) return;
    player = createAudioPlayer(require("../../../assets/sons/toque-timer.wav"));
    tocarUmaVez();
    timers.push(setInterval(tocarUmaVez, REPETICAO_DO_TOQUE_MS));
  } catch {}
}

const batidaTatil = () =>
  void Haptics.notificationAsync(
    Haptics.NotificationFeedbackType.Warning,
  ).catch(() => {});

/** Toque, vibração e háptico em repetição até `cancelarAviso`. Falhar aqui nunca pode afetar a tela. */
export function avisarFimDoTempo() {
  pararAlarme();
  limite = setTimeout(cancelarAviso, ALARME_MAXIMO_MS);
  void iniciarToque();

  try {
    Vibration.vibrate(PADRAO, Platform.OS === "android");
    batidaTatil();
    timers.push(setInterval(batidaTatil, REPETICAO_TATIL_MS));
  } catch {}
}

export function cancelarAviso() {
  pararAlarme();
  try {
    Vibration.cancel();
  } catch {}
}
