import { Check } from 'lucide-react-native';
import { createContext, use, useCallback, useEffect, useState, type ReactNode } from 'react';
import { AccessibilityInfo, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, layout, radius, shadows, spacing, typography } from '@/theme';

const DURATION_MS = 2500;
// Com botão, a pessoa precisa de tempo para ler e tocar.
const DURATION_WITH_ACTION_MS = 4500;
// Altura da barra de abas, para o aviso não ficar atrás do botão "+".
const ABOVE_TAB_BAR = 120;

type Acao = { rotulo: string; aoTocar: () => void };

type MostrarAviso = (mensagem: string, acao?: Acao) => void;

const ToastContext = createContext<MostrarAviso>(() => {});

/** Mostra um aviso breve, que continua na tela mesmo depois de trocar de rota. */
export const useToast = () => use(ToastContext);

export function ToastProvider({ children }: { children: ReactNode }) {
  const insets = useSafeAreaInsets();
  const [aviso, setAviso] = useState<{ mensagem: string; acao?: Acao; vez: number } | null>(null);

  const mostrar = useCallback<MostrarAviso>(
    (mensagem, acao) =>
      setAviso((anterior) => ({ mensagem, acao, vez: (anterior?.vez ?? 0) + 1 })),
    [],
  );

  useEffect(() => {
    if (!aviso) return;
    AccessibilityInfo.announceForAccessibility(aviso.mensagem);
    const duracao = aviso.acao ? DURATION_WITH_ACTION_MS : DURATION_MS;
    const relogio = setTimeout(() => setAviso(null), duracao);
    return () => clearTimeout(relogio);
  }, [aviso]);

  const acao = aviso?.acao;

  return (
    <ToastContext value={mostrar}>
      {children}
      {aviso && (
        <View
          style={[
            styles.area,
            { bottom: insets.bottom + ABOVE_TAB_BAR },
            // Sem botão, os toques atravessam o aviso.
            acao && styles.areaTocavel,
          ]}>
          <View style={[styles.toast, acao && styles.toastComAcao]} role="status" aria-live="polite">
            <View aria-hidden>
              <Check size={20} strokeWidth={3} color={colors.papel} />
            </View>
            <Text style={styles.text}>{aviso.mensagem}</Text>
            {acao && (
              <Pressable
                role="button"
                onPress={() => {
                  setAviso(null);
                  acao.aoTocar();
                }}
                style={({ pressed }) => [styles.action, pressed && styles.pressed]}>
                <Text style={styles.actionText}>{acao.rotulo}</Text>
              </Pressable>
            )}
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
  areaTocavel: {
    pointerEvents: 'box-none',
  },
  toastComAcao: {
    paddingVertical: spacing.xs,
    paddingRight: spacing.sm,
  },
  action: {
    minHeight: layout.touchTarget,
    minWidth: layout.touchTarget,
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
  },
  actionText: {
    ...typography.message,
    textDecorationLine: 'underline',
    color: colors.miolo,
  },
  pressed: {
    opacity: 0.7,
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
    lineHeight: 19,
    flexShrink: 1,
    color: colors.papel,
  },
});
