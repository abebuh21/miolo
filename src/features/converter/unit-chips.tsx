import { Check } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ChipCarousel } from '@/components/chip-carousel';
import type { UnidadeDeMedida } from '@/features/measures/units';
import { colors, layout, radius, typography } from '@/theme';

import { ESPACO_ENTRE_CHIPS, PADDING_DO_CHIP } from './layout';

type Opcao = {
  valor: UnidadeDeMedida;
  /** Como aparece no chip. */
  rotulo: string;
  /** Como o leitor de tela lê. */
  falado: string;
};

export const UNIDADES_DO_CONVERSOR: readonly Opcao[] = [
  { valor: 'g', rotulo: 'g', falado: 'gramas' },
  { valor: 'ml', rotulo: 'ml', falado: 'mililitros' },
  { valor: 'xícara', rotulo: 'xícara', falado: 'xícara' },
  { valor: 'colher de sopa', rotulo: 'col. sopa', falado: 'colher de sopa' },
  { valor: 'colher de chá', rotulo: 'col. chá', falado: 'colher de chá' },
];

type UnitChipsProps = {
  selecionada: UnidadeDeMedida;
  onSelecionar: (unidade: UnidadeDeMedida) => void;
};

/** Carrossel de unidades, cortado na margem do conteúdo, com um degradê onde ainda há o que rolar. */
export function UnitChips({ selecionada, onSelecionar }: UnitChipsProps) {
  return (
    <View style={styles.faixa}>
      <ChipCarousel
        role="radiogroup"
        accessibilityLabel="Unidade"
        fundo={colors.papel}
        espaco={ESPACO_ENTRE_CHIPS}
        centralizar>
        {UNIDADES_DO_CONVERSOR.map(({ valor, rotulo, falado }) => {
          const marcada = valor === selecionada;

          return (
            <Pressable
              key={valor}
              role="radio"
              accessibilityLabel={falado}
              accessibilityState={{ selected: marcada, checked: marcada }}
              onPress={() => onSelecionar(valor)}
              style={({ pressed }) => [styles.chip, marcada && styles.marcado, pressed && styles.pressionado]}>
              {/* O check reforça a seleção, mas o estado "selecionado" já vai para o leitor de tela. */}
              {marcada && (
                <View aria-hidden>
                  <Check size={16} strokeWidth={3.5} color={colors.papel} />
                </View>
              )}
              <Text style={[styles.rotulo, marcada && styles.rotuloMarcado]}>{rotulo}</Text>
            </Pressable>
          );
        })}
      </ChipCarousel>
    </View>
  );
}

const styles = StyleSheet.create({
  faixa: {
    height: layout.touchTarget,
  },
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
