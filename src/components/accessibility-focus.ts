import { AccessibilityInfo, findNodeHandle } from 'react-native';

/** Leva o foco do leitor de tela para o elemento. Na web, foca o próprio elemento. */
export function focarNoAcessivel(elemento: unknown) {
  if (!elemento) return;
  try {
    const no = findNodeHandle(elemento as never);
    if (no) AccessibilityInfo.setAccessibilityFocus(no);
  } catch {
    (elemento as { focus?: () => void }).focus?.();
  }
}
