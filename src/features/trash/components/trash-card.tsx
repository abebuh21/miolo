import { Pressable, StyleSheet, Text, View } from 'react-native';

import { RecipeIcon } from '@/features/recipes/components/recipe-icon';
import type { ResumoReceita } from '@/features/recipes/types';
import { diasRestantes, textoDeExclusao, textoDeRestante } from '@/features/recipes/trash';
import { colors, radius, spacing, typography } from '@/theme';

type Props = {
  receita: ResumoReceita;
  agora: Date;
  desabilitado: boolean;
  onRestaurar: () => void;
  onExcluir: () => void;
};

export function TrashCard({ receita, agora, desabilitado, onRestaurar, onExcluir }: Props) {
  const restante = textoDeRestante(diasRestantes(receita.excluidaEm!, agora));
  const exclusao = textoDeExclusao(receita.excluidaEm!);

  return (
    <View
      style={styles.cartao}
      accessible={false}
      accessibilityLabel={`${receita.titulo}. ${exclusao}. ${restante}.`}>
      <View style={styles.topo}>
        <RecipeIcon icone={receita.icone} categoria={receita.categoria} tamanho={64} />
        <View style={styles.textos}>
          <Text style={styles.titulo} numberOfLines={2}>
            {receita.titulo}
          </Text>
          <Text style={styles.meta}>{exclusao}</Text>
          <Text style={styles.restante}>{restante}</Text>
        </View>
      </View>
      <View style={styles.acoes}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Restaurar ${receita.titulo}`}
          disabled={desabilitado}
          onPress={onRestaurar}
          style={[styles.botao, styles.restaurar, desabilitado && styles.inativo]}>
          <Text style={styles.restaurarTexto}>Restaurar</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Excluir ${receita.titulo} definitivamente`}
          disabled={desabilitado}
          onPress={onExcluir}
          style={[styles.botao, styles.excluir, desabilitado && styles.inativo]}>
          <Text style={styles.excluirTexto}>Excluir de vez</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cartao: {
    gap: spacing.md,
    padding: spacing.lg,
    backgroundColor: colors.papel,
    borderWidth: 1,
    borderColor: colors.borda,
    borderRadius: radius.card,
  },
  topo: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  textos: {
    flex: 1,
    justifyContent: 'center',
  },
  titulo: {
    ...typography.cardTitle,
    color: colors.chocolate,
  },
  meta: {
    ...typography.fieldHint,
    color: colors.textoSuave,
  },
  restante: {
    ...typography.fieldLabel,
    color: colors.morangoDoce,
  },
  acoes: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  botao: {
    flex: 1,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
  },
  restaurar: {
    backgroundColor: colors.morangoDoce,
  },
  restaurarTexto: {
    ...typography.modalButton,
    fontSize: 15,
    color: colors.papel,
  },
  excluir: {
    borderWidth: 2,
    borderColor: colors.borda,
  },
  excluirTexto: {
    ...typography.modalButton,
    fontSize: 15,
    color: colors.morangoDoce,
  },
  inativo: {
    opacity: 0.55,
  },
});
