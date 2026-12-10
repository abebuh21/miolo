import { Trash2, type LucideIcon } from 'lucide-react-native';
import {
  ActivityIndicator,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { colors, radius, spacing, typography } from '@/theme';

const MAX_WIDTH = 310;
const BUTTON_HEIGHT = 52;
const ICON_CIRCLE = 72;

type ConfirmModalProps = {
  visivel: boolean;
  titulo: string;
  mensagem: string;
  /** Ação destrutiva. */
  rotuloConfirmar: string;
  rotuloCancelar: string;
  onConfirmar: () => void;
  onCancelar: () => void;
  /** Enquanto a ação roda, os botões travam e o modal não fecha. */
  ocupado?: boolean;
  erro?: string | null;
  Icone?: LucideIcon;
};

export function ConfirmModal({
  visivel,
  titulo,
  mensagem,
  rotuloConfirmar,
  rotuloCancelar,
  onConfirmar,
  onCancelar,
  ocupado = false,
  erro,
  Icone = Trash2,
}: ConfirmModalProps) {
  const cancelar = () => {
    if (!ocupado) onCancelar();
  };

  return (
    <Modal
      visible={visivel}
      transparent
      animationType="fade"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={cancelar}>
      <View style={styles.overlay}>
        {/* Fora da árvore de acessibilidade: o leitor de tela fecha pelo botão. */}
        <Pressable
          style={styles.scrim}
          onPress={cancelar}
          focusable={false}
          tabIndex={-1}
          aria-hidden
          importantForAccessibility="no"
        />
        <View style={styles.card} role="alertdialog" accessibilityViewIsModal aria-label={titulo}>
          <ScrollView contentContainerStyle={styles.content} bounces={false}>
            <View style={styles.iconCircle} aria-hidden>
              <Icone size={32} strokeWidth={2.75} color={colors.morangoDoce} />
            </View>
            <Text role="heading" style={styles.title}>
              {titulo}
            </Text>
            <Text style={styles.message}>{mensagem}</Text>
            {erro ? (
              <Text role="alert" style={styles.error}>
                {erro}
              </Text>
            ) : null}
            <Pressable
              role="button"
              onPress={onConfirmar}
              disabled={ocupado}
              accessibilityState={{ disabled: ocupado, busy: ocupado }}
              style={({ pressed }) => [
                styles.button,
                styles.confirm,
                (pressed || ocupado) && styles.dimmed,
              ]}>
              {ocupado && <ActivityIndicator color={colors.papel} />}
              <Text style={[styles.buttonText, styles.confirmText]}>{rotuloConfirmar}</Text>
            </Pressable>
            <Pressable
              role="button"
              onPress={cancelar}
              disabled={ocupado}
              accessibilityState={{ disabled: ocupado }}
              style={({ pressed }) => [
                styles.button,
                styles.cancel,
                (pressed || ocupado) && styles.dimmed,
              ]}>
              <Text style={styles.buttonText}>{rotuloCancelar}</Text>
            </Pressable>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xxl,
  },
  scrim: {
    ...StyleSheet.absoluteFill,
    backgroundColor: `${colors.cacau}99`,
  },
  card: {
    width: '100%',
    maxWidth: MAX_WIDTH,
    maxHeight: '100%',
    backgroundColor: colors.papel,
    borderWidth: 1.5,
    borderColor: colors.borda,
    borderRadius: radius.button,
  },
  content: {
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.xxl,
    paddingVertical: spacing.xxl,
  },
  iconCircle: {
    width: ICON_CIRCLE,
    height: ICON_CIRCLE,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.morangoClaro,
    borderRadius: radius.full,
  },
  title: {
    ...typography.title,
    textAlign: 'center',
    color: colors.chocolate,
  },
  message: {
    ...typography.message,
    textAlign: 'center',
    color: colors.textoSuave,
  },
  error: {
    ...typography.fieldHint,
    textAlign: 'center',
    color: colors.morangoDoce,
  },
  button: {
    alignSelf: 'stretch',
    minHeight: BUTTON_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
  },
  confirm: {
    backgroundColor: colors.morangoDoce,
  },
  cancel: {
    borderWidth: 2,
    borderColor: colors.borda,
  },
  dimmed: {
    opacity: 0.7,
  },
  buttonText: {
    ...typography.modalButton,
    flexShrink: 1,
    textAlign: 'center',
    color: colors.chocolate,
  },
  confirmText: {
    color: colors.papel,
  },
});
