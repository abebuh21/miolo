import { Check } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, layout, radius, typography } from '@/theme';

export type TomDoChip = 'doce' | 'coral';

type ChipProps = {
  /** Como aparece no chip. */
  rotulo: string;
  /** Como o leitor de tela lê. */
  falado?: string;
  marcada: boolean;
  onPress: () => void;
  /** `radio` para escolha única dentro de um `radiogroup`; `button` para filtros que se desmarcam. */
  papel?: 'radio' | 'button';
  /** `coral` é o rosa do botão "+", como nos protótipos e em todos os chips; `doce` é o tom escuro, de contraste 4,5:1. */
  tom?: TomDoChip;
};

/**
 * O chip do app: 44 px de altura, 14 px nas laterais, 6 px entre check e texto, texto 15 ExtraBold.
 * Todas as telas usam este componente, então as medidas ficam só aqui.
 */
export function Chip({ rotulo, falado = rotulo, marcada, onPress, papel = 'radio', tom = 'coral' }: ChipProps) {
  return (
    <Pressable
      role={papel}
      accessibilityLabel={falado}
      accessibilityState={papel === 'radio' ? { selected: marcada, checked: marcada } : { selected: marcada }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        marcada && (tom === 'doce' ? styles.marcado : styles.marcadoCoral),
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
    gap: layout.chipGap,
    paddingHorizontal: layout.chipPadding,
    backgroundColor: colors.papel,
    borderWidth: 1,
    borderColor: colors.borda,
    borderRadius: radius.full,
  },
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
