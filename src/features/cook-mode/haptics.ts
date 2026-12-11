import * as Haptics from 'expo-haptics';

/** O toque é só um reforço: se o aparelho não suportar, o preparo segue normalmente. */
export async function toqueLeve() {
  try {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  } catch {}
}

export async function toqueDeSucesso() {
  try {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  } catch {}
}
