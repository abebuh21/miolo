import { CircleAlert, Info, Trash2 } from 'lucide-react-native';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '@/theme';

type FormFooterProps = {
  editando: boolean;
  salvando: boolean;
  falhou: boolean;
  onSalvar: () => void;
  onMoverParaLixeira: () => void;
};

export function FormFooter({
  editando,
  salvando,
  falhou,
  onSalvar,
  onMoverParaLixeira,
}: FormFooterProps) {
  return (
    <View style={styles.footer}>
      {falhou && (
        <View style={styles.failure} role="alert">
          <View style={styles.failureRow}>
            <View aria-hidden>
              <CircleAlert size={20} strokeWidth={2.75} color={colors.morangoDoce} />
            </View>
            <Text style={styles.failureText}>
              Não deu para salvar, porque o app não conseguiu gravar no aparelho. O que você
              digitou continua aqui: tente de novo.
            </Text>
          </View>
          <Pressable
            role="button"
            onPress={onSalvar}
            style={({ pressed }) => [styles.retry, pressed && styles.pressed]}>
            <Text style={styles.retryText}>Tentar de novo</Text>
          </Pressable>
        </View>
      )}

      <Pressable
        role="button"
        onPress={onSalvar}
        disabled={salvando}
        accessibilityState={{ disabled: salvando, busy: salvando }}
        aria-disabled={salvando}
        style={({ pressed }) => [styles.primary, (pressed || salvando) && styles.pressed]}>
        {salvando && <ActivityIndicator color={colors.papel} />}
        <Text style={styles.primaryText}>
          {editando ? 'Salvar alterações' : 'Salvar em Minhas Receitas'}
        </Text>
      </Pressable>

      {editando && (
        <Pressable
          role="button"
          onPress={onMoverParaLixeira}
          disabled={salvando}
          accessibilityState={{ disabled: salvando }}
          aria-disabled={salvando}
          style={({ pressed }) => [styles.danger, (pressed || salvando) && styles.pressed]}>
          <View aria-hidden>
            <Trash2 size={20} strokeWidth={2.75} color={colors.morangoDoce} />
          </View>
          <Text style={styles.dangerText}>Mover para a lixeira</Text>
        </Pressable>
      )}

      <View style={styles.notice}>
        <View aria-hidden>
          <Info size={20} strokeWidth={2.75} color={colors.folhaEscura} />
        </View>
        <Text style={styles.noticeText}>
          {editando
            ? 'As alterações valem só para esta receita. Receitas do catálogo não mudam.'
            : 'Receitas criadas por você podem ser editadas e excluídas a qualquer momento.'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    gap: spacing.md,
  },
  failure: {
    gap: spacing.sm,
    padding: spacing.lg,
    backgroundColor: colors.papel,
    borderWidth: 2,
    borderColor: colors.morangoDoce,
    borderRadius: radius.tile,
  },
  failureRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  failureText: {
    ...typography.fieldHint,
    flex: 1,
    color: colors.morangoDoce,
  },
  retry: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.morangoClaro,
    borderRadius: radius.full,
  },
  retryText: {
    ...typography.modalButton,
    color: colors.chocolate,
  },
  // morangoDoce em vez do morango do Figma: o texto claro precisa de contraste 4,5:1.
  primary: {
    minHeight: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    backgroundColor: colors.morangoDoce,
    borderRadius: radius.full,
  },
  primaryText: {
    ...typography.button,
    flexShrink: 1,
    textAlign: 'center',
    color: colors.papel,
  },
  danger: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderWidth: 2,
    borderColor: colors.morangoDoce,
    borderRadius: radius.full,
  },
  dangerText: {
    ...typography.modalButton,
    flexShrink: 1,
    textAlign: 'center',
    color: colors.morangoDoce,
  },
  pressed: {
    opacity: 0.7,
  },
  notice: {
    flexDirection: 'row',
    gap: spacing.sm,
    padding: spacing.lg,
    backgroundColor: colors.salviaClara,
    borderRadius: radius.tile,
  },
  noticeText: {
    ...typography.fieldHint,
    flex: 1,
    color: colors.folhaEscura,
  },
});
