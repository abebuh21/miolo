import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import type { SvgProps } from 'react-native-svg';

import { buscarDensidade } from '@/features/measures/find-density';
import { ICONES_TROCA, type IconeTroca } from '@/features/swaps/icons';
import { colors, radius } from '@/theme';

/** Os ícones que o guia de trocas já tem, pelo nome de referência na tabela de densidades. */
const ICONE_POR_INGREDIENTE: Record<string, IconeTroca> = {
  'farinha de trigo': 'farinha-de-trigo',
  'açúcar refinado': 'acucar-refinado',
  manteiga: 'manteiga',
  leite: 'leite',
  'óleo vegetal': 'oleo',
  'fermento biológico seco': 'fermento-seco',
  sal: 'sal',
  'fermento químico': 'fermento-quimico',
  'bicarbonato de sódio': 'bicarbonato',
  'amido de milho': 'amido-de-milho',
  'cacau em pó': 'cacau-em-po',
  'açúcar de confeiteiro': 'acucar-de-confeiteiro',
  'açúcar mascavo': 'acucar-mascavo',
  mel: 'mel',
  iogurte: 'iogurte',
  'cream cheese': 'cream-cheese',
  aveia: 'aveia',
  'farinha integral': 'farinha-integral',
  'gotas de chocolate': 'gotas-de-chocolate',
  'queijo parmesão ralado': 'parmesao',
  azeite: 'azeite',
  'leite em pó': 'leite-em-po',
  'leite condensado': 'leite-condensado',
  'creme de leite': 'creme-de-leite',
  'leite de coco': 'leite-de-coco',
  leitelho: 'leitelho',
  'requeijão cremoso': 'requeijao',
  fubá: 'fuba',
  'farinha de rosca': 'farinha-de-rosca',
  'farinha com fermento': 'farinha-com-fermento',
  'polvilho azedo': 'polvilho',
  melado: 'melado',
  'óleo de coco': 'oleo-de-coco',
  'pasta de amendoim': 'pasta-de-amendoim',
  'molho de tomate': 'molho-de-tomate',
  'essência de baunilha': 'baunilha',
  'chocolate meio amargo': 'chocolate',
  'coco ralado': 'coco',
  'castanhas picadas': 'castanhas-e-nozes',
  'arroz branco': 'arroz-branco',
  quinoa: 'quinoa',
  banha: 'banha',
  'gordura vegetal': 'gordura-vegetal',
};

export const NOMES_COM_ICONE = Object.keys(ICONE_POR_INGREDIENTE);

/** O ícone do ingrediente, ou `null` quando não há (o ingrediente digitado pode ser qualquer um). */
export function iconeDoIngrediente(nome: string): IconeTroca | null {
  const referencia = buscarDensidade(nome)?.nome;
  if (!referencia || !Object.prototype.hasOwnProperty.call(ICONE_POR_INGREDIENTE, referencia)) {
    return null;
  }
  return ICONE_POR_INGREDIENTE[referencia];
}

const FUNDO_DOS_ICONES = '#F7D6CE';

/** Refaz o desenho do ícone com outra cor de fundo; as demais cores ficam como estão. */
export function trocarFundo(no: ReactNode, cor: string): ReactNode {
  if (!isValidElement(no)) return no;
  const { fill, children } = no.props as { fill?: string; children?: ReactNode };
  const novo: { fill?: string; children?: ReactNode } = {};
  if (fill === FUNDO_DOS_ICONES) novo.fill = cor;
  if (children !== undefined) novo.children = Children.map(children, (filho) => trocarFundo(filho, cor));
  return cloneElement(no, novo);
}

type IngredientIconProps = {
  nome: string;
  tamanho: number;
  /** Recorta em círculo, como no cartão do ingrediente. */
  redondo?: boolean;
  /** Troca o fundo do desenho do ícone, só onde esta opção for usada. */
  fundo?: string;
};

/** Decorativo: o nome do ingrediente sempre aparece ao lado. Sem ícone, sobra o fundo liso. */
export function IngredientIcon({ nome, tamanho, redondo, fundo }: IngredientIconProps) {
  const slug = iconeDoIngrediente(nome);
  const Icone = slug ? ICONES_TROCA[slug] : null;

  return (
    <View
      aria-hidden
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[
        styles.fundo,
        { width: tamanho, height: tamanho, borderRadius: redondo ? radius.full : tamanho * 0.15 },
      ]}>
      {Icone &&
        (fundo ? (
          trocarFundo((Icone as (props: SvgProps) => ReactElement)({ width: tamanho, height: tamanho }), fundo)
        ) : (
          <Icone width={tamanho} height={tamanho} />
        ))}
    </View>
  );
}

const styles = StyleSheet.create({
  fundo: {
    overflow: 'hidden',
    backgroundColor: colors.miolo,
  },
});
