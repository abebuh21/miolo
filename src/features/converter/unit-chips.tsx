import { StyleSheet, View } from 'react-native';

import { ChipCarousel } from '@/components/chip-carousel';
import type { UnidadeDeMedida } from '@/features/measures/units';
import { colors, layout } from '@/theme';

import { ESPACO_ENTRE_CHIPS } from './layout';
import { OptionChip, type TomDoChip } from './option-chip';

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
  tom?: TomDoChip;
};

/** Carrossel de unidades, cortado na margem do conteúdo, com um degradê onde ainda há o que rolar. */
export function UnitChips({ selecionada, onSelecionar, tom }: UnitChipsProps) {
  return (
    <View style={styles.faixa}>
      <ChipCarousel
        role="radiogroup"
        accessibilityLabel="Unidade"
        fundo={colors.papel}
        espaco={ESPACO_ENTRE_CHIPS}
        centralizar>
        {UNIDADES_DO_CONVERSOR.map(({ valor, rotulo, falado }) => (
          <OptionChip
            key={valor}
            rotulo={rotulo}
            falado={falado}
            marcada={valor === selecionada}
            tom={tom}
            onPress={() => onSelecionar(valor)}
          />
        ))}
      </ChipCarousel>
    </View>
  );
}

const styles = StyleSheet.create({
  faixa: {
    height: layout.touchTarget,
  },
});
