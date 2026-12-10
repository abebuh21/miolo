import { Check } from 'lucide-react-native';
import { createContext, use, useCallback, useEffect, useState, type ReactNode } from 'react';
import { AccessibilityInfo, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, layout, radius, shadows, spacing, typography } from '@/theme';

const DURATION_MS = 3500;
// Altura da barra de abas, para o aviso não ficar atrás do botão "+".
const ABOVE_TAB_BAR = 120;

const ToastContext = createContext<(mensagem: string) => void>(() => {});

/** Mostra um aviso breve, que continua na tela mesmo depois de trocar de rota. */
export const useToast = () => use(ToastContext);

export function ToastProvider({ children }: { children: ReactNode }) {
  const insets = useSafeAreaInsets();
  const [aviso, setAviso] = useState<{ mensagem: string; vez: number } | null>(null);

  const mostrar = useCallback(
    (mensagem: string) => setAviso((anterior) => ({ mensagem, vez: (anterior?.vez ?? 0) + 1 })),
    [],
  );

  useEffect(() => {
    if (!aviso) return;
    AccessibilityInfo.announceForAccessibility(aviso.mensagem);
    const relogio = setTimeout(() => setAviso(null), DURATION_MS);
    return () => clearTimeout(relogio);
  }, [aviso]);

  return (
    <ToastContext value={mostrar}>
      {children}
      {aviso && (
        <View style={[styles.area, { bottom: insets.bottom + ABOVE_TAB_BAR }]}>
          <View style={styles.toast} role="status" aria-live="polite">
            <View aria-hidden>
              <Check size={20} strokeWidth={3} color={colors.papel} />
            </View>
            <Text style={styles.text}>{aviso.mensagem}</Text>
          </View>
        </View>
      )}
    </ToastContext>
  );
}

const styles = StyleSheet.create({
  area: {
    position: 'absolute',
    left: spacing.xl,
    right: spacing.xl,
    alignItems: 'center',
    pointerEvents: 'none',
  },
  toast: {
    maxWidth: layout.maxBarWidth,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.folhaEscura,
    borderRadius: radius.chip,
    boxShadow: shadows.navbar,
  },
  text: {
    ...typography.message,
    flexShrink: 1,
    color: colors.papel,
  },
});
