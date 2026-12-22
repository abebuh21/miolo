import { StyleSheet, View } from 'react-native';

import { Chip, type TomDoChip } from '@/components/chip';
import { ChipCarousel } from '@/components/chip-carousel';
import type { UnidadeDeMedida } from '@/features/measures/units';
import { colors, layout } from '@/theme';

type Opcao = {
  valor: UnidadeDeMedida;
  rotulo: string;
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

export function UnitChips({ selecionada, onSelecionar, tom }: UnitChipsProps) {
  return (
    <View style={styles.faixa}>
      <ChipCarousel
        role="radiogroup"
        accessibilityLabel="Unidade"
        fundo={colors.papel}
        espaco={layout.chipGap}
        centralizar>
        {UNIDADES_DO_CONVERSOR.map(({ valor, rotulo, falado }) => (
          <Chip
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
