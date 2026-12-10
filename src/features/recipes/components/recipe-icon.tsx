import { Cake, Candy, ChefHat, Croissant, Pizza, type LucideIcon } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import { colors, radius } from '@/theme';

import type { Categoria } from '../types';

const AZULEJOS: Record<Categoria, { cor: string; Icone: LucideIcon }> = {
  paes: { cor: colors.salviaClara, Icone: Croissant },
  tortas: { cor: colors.miolo, Icone: Pizza },
  bolos: { cor: colors.morangoClaro, Icone: Cake },
  doces: { cor: colors.salviaClara, Icone: Candy },
  outros: { cor: colors.miolo, Icone: ChefHat },
};

/** Cor de fundo do azulejo, para áreas maiores que o próprio ícone. */
export function corDoAzulejo(categoria: Categoria): string {
  return AZULEJOS[categoria].cor;
}

type RecipeIconProps = {
  /** Nome da ilustração da receita (ex.: `pao-de-leite`). Ainda não usado. */
  icone: string;
  categoria: Categoria;
  tamanho: number;
};

export function RecipeIcon({ categoria, tamanho }: RecipeIconProps) {
  const { cor, Icone } = AZULEJOS[categoria];

  return (
    <View
      aria-hidden
      style={[styles.azulejo, { width: tamanho, height: tamanho, backgroundColor: cor }]}>
      {/* TODO(icones): desenhar aqui a ilustração de `icone` (Figma, componentes "Receita/..."
          e os 5 ícones de categoria). Quem usa o componente não muda. */}
      <Icone size={tamanho * 0.6} color={colors.crosta} strokeWidth={1.75} />
    </View>
  );
}

const styles = StyleSheet.create({
  azulejo: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.tile,
  },
});
