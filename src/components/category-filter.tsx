import { ChipCarousel } from '@/components/chip-carousel';
import { Chip } from '@/components/chip';
import { colors, layout } from '@/theme';

export type OpcaoDoFiltro<T extends string> = {
  valor: T;
  rotulo: string;
};

type CategoryFilterProps<T extends string> = {
  /** As categorias, sem a "Todas": ela vem sempre primeiro. */
  opcoes: readonly OpcaoDoFiltro<T>[];
  /** `undefined` significa "Todas". */
  selecionada?: T;
  onSelecionar: (categoria: T | undefined) => void;
  /** A cor que está atrás do filtro: é para ela que o degradê do fim desmancha. */
  fundo?: string;
  accessibilityLabel?: string;
  /** O rótulo do chip que desmarca o filtro. "Todas" para receitas e trocas, "Todos" para ingredientes. */
  rotuloDeTodas?: string;
};

/** Filtro de categorias em carrossel, com "Todas" na frente, check no marcado e degradê no fim. */
export function CategoryFilter<T extends string>({
  opcoes,
  selecionada,
  onSelecionar,
  fundo = colors.creme,
  accessibilityLabel = 'Filtrar por categoria',
  rotuloDeTodas = 'Todas',
}: CategoryFilterProps<T>) {
  const todas: readonly { valor: T | undefined; rotulo: string }[] = [
    { valor: undefined, rotulo: rotuloDeTodas },
    ...opcoes,
  ];

  return (
    <ChipCarousel fundo={fundo} espaco={layout.chipGap} accessibilityLabel={accessibilityLabel}>
      {todas.map(({ valor, rotulo }) => {
        const marcada = valor === selecionada;

        return (
          <Chip
            key={rotulo}
            papel="button"
            rotulo={rotulo}
            marcada={marcada}
            // Tocar de novo na categoria marcada volta para "Todas".
            onPress={() => onSelecionar(marcada ? undefined : valor)}
          />
        );
      })}
    </ChipCarousel>
  );
}
