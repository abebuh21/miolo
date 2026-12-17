import { Pencil } from 'lucide-react-native';
import { forwardRef, type ComponentRef } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, fontFamily, spacing } from '@/theme';

import { Cartao } from './card';
import { IngredientIcon } from './ingredient-icon';
import { nomeParaExibir } from './ingredient-list';

const ICONE = 44;
const AUMENTO_MAXIMO_DA_FONTE = 1.3;

type IngredientCardProps = {
  nome: string;
  onPress: () => void;
};

/** O ingrediente escolhido. Tocar abre a escolha de outro. */
export const IngredientCard = forwardRef<ComponentRef<typeof Pressable>, IngredientCardProps>(function IngredientCard(
  { nome, onPress },
  ref,
) {
  const exibido = nomeParaExibir(nome);

  return (
    <Pressable
      ref={ref}
      accessibilityRole="button"
      accessibilityLabel={`Ingrediente: ${exibido}`}
      accessibilityHint="Toque para trocar o ingrediente"
      onPress={onPress}
      style={({ pressed }) => pressed && styles.pressionado}>
      <Cartao style={styles.linha}>
        <IngredientIcon nome={nome} tamanho={ICONE} redondo />
        <View style={styles.textos}>
          <Text maxFontSizeMultiplier={AUMENTO_MAXIMO_DA_FONTE} style={styles.nome}>
            {exibido}
          </Text>
          <Text maxFontSizeMultiplier={AUMENTO_MAXIMO_DA_FONTE} style={styles.dica}>
            toque para trocar o ingrediente
          </Text>
        </View>
        {/* Marca que o cartão se edita; o leitor de tela já ouve a dica do botão. */}
        <View aria-hidden>
          <Pencil size={22} strokeWidth={2.75} color={colors.textoMedio} />
        </View>
      </Cartao>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  textos: {
    flex: 1,
    minWidth: 0,
  },
  nome: {
    fontFamily: fontFamily.title,
    fontSize: 21,
    lineHeight: 28,
    color: colors.chocolate,
  },
  dica: {
    fontFamily: fontFamily.bodyBold,
    fontSize: 13,
    lineHeight: 18,
    color: colors.textoSuave,
  },
  pressionado: {
    opacity: 0.85,
  },
});
