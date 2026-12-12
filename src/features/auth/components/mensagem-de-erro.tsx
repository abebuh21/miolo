import { CircleAlert } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '@/theme';

/** Erro que não é de um campo só. Fica numa região viva para o leitor de tela avisar na hora. */
export function MensagemDeErro({ mensagem }: { mensagem: string | null }) {
  if (!mensagem) return null;

  return (
    <View style={styles.caixa} role="alert" accessibilityLiveRegion="assertive">
      <View aria-hidden style={styles.icone}>
        <CircleAlert size={18} strokeWidth={2.75} color={colors.morangoDoce} />
      </View>
      <Text style={styles.texto}>{mensagem}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  caixa: {
    flexDirection: 'row',
    gap: spacing.sm,
    padding: spacing.md,
    backgroundColor: colors.morangoClaro,
    borderRadius: radius.tile,
  },
  icone: {
    paddingTop: 2,
  },
  texto: {
    ...typography.fieldHint,
    flex: 1,
    color: colors.morangoEscuro,
  },
});
