import { Check } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, layout, radius, typography } from '@/theme';

import { ESPACO_ENTRE_CHIPS, PADDING_DO_CHIP } from './layout';

type OptionChipProps = {
  /** Como aparece no chip. */
  rotulo: string;
  /** Como o leitor de tela lê. */
  falado: string;
  marcada: boolean;
  onPress: () => void;
  /** `doce` é o padrão do conversor (contraste de 4,5:1); `coral` é o rosa do botão "+", como na gaveta do protótipo. */
  tom?: TomDoChip;
};

export type TomDoChip = 'doce' | 'coral';

/** Um chip de escolha única, com check quando marcado. Vai dentro de um grupo `radiogroup`. */
export function OptionChip({ rotulo, falado, marcada, onPress, tom = 'doce' }: OptionChipProps) {
  return (
    <Pressable
      role="radio"
      accessibilityLabel={falado}
      accessibilityState={{ selected: marcada, checked: marcada }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        marcada && (tom === 'coral' ? styles.marcadoCoral : styles.marcado),
        pressed && styles.pressionado,
      ]}>
      {/* O check reforça a seleção, mas o estado "selecionado" já vai para o leitor de tela. */}
      {marcada && (
        <View aria-hidden>
          <Check size={16} strokeWidth={3.5} color={colors.papel} />
        </View>
      )}
      <Text style={[styles.rotulo, marcada && styles.rotuloMarcado]}>{rotulo}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    height: layout.touchTarget,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: ESPACO_ENTRE_CHIPS,
    paddingHorizontal: PADDING_DO_CHIP,
    backgroundColor: colors.papel,
    borderWidth: 1,
    borderColor: colors.borda,
    borderRadius: radius.full,
  },
  // morangoDoce em vez do morango do Figma: o texto claro precisa de contraste 4,5:1.
  marcado: {
    backgroundColor: colors.morangoDoce,
    borderColor: colors.morangoDoce,
  },
  marcadoCoral: {
    backgroundColor: colors.morango,
    borderColor: colors.morango,
  },
  pressionado: {
    opacity: 0.7,
  },
  rotulo: {
    ...typography.chip,
    color: colors.chocolate,
  },
  rotuloMarcado: {
    color: colors.papel,
  },
});
