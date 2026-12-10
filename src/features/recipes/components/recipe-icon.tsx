import { Cake, Candy, ChefHat, Croissant, Pizza, type LucideIcon } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import { colors, radius } from '@/theme';

import { FUNDOS_RECEITA, ICONES_RECEITA, type IconeReceita } from '../icons';
import type { Categoria } from '../types';

const AZULEJOS: Record<Categoria, { cor: string; Icone: LucideIcon }> = {
  paes: { cor: colors.salviaClara, Icone: Croissant },
  tortas: { cor: colors.miolo, Icone: Pizza },
  bolos: { cor: colors.morangoClaro, Icone: Cake },
  doces: { cor: colors.salviaClara, Icone: Candy },
  outros: { cor: colors.miolo, Icone: ChefHat },
};

/** Raio do azulejo desenhado dentro das ilustrações: 14,4 em um viewBox de 120. */
const RAIO_DA_ILUSTRACAO = 0.12;

export function temIlustracao(icone: string): icone is IconeReceita {
  return Object.prototype.hasOwnProperty.call(ICONES_RECEITA, icone);
}

/** Cor de fundo do azulejo, para áreas maiores que o próprio ícone. */
export function corDoFundo(icone: string, categoria: Categoria): string {
  return temIlustracao(icone) ? FUNDOS_RECEITA[icone] : AZULEJOS[categoria].cor;
}

type RecipeIconProps = {
  /** Slug da ilustração. Receitas do usuário não têm uma e usam o ícone da categoria. */
  icone: string;
  categoria: Categoria;
  tamanho: number;
};

export function RecipeIcon({ icone, categoria, tamanho }: RecipeIconProps) {
  const medidas = { width: tamanho, height: tamanho };

  if (temIlustracao(icone)) {
    const Ilustracao = ICONES_RECEITA[icone];

    return (
      <View
        aria-hidden
        style={[styles.ilustracao, medidas, { borderRadius: tamanho * RAIO_DA_ILUSTRACAO }]}>
        <Ilustracao width={tamanho} height={tamanho} />
      </View>
    );
  }

  const { cor, Icone } = AZULEJOS[categoria];

  return (
    <View aria-hidden style={[styles.azulejo, medidas, { backgroundColor: cor }]}>
      {/* TODO(icones-categoria): trocar pelos 5 ícones de categoria do Figma. */}
      <Icone size={tamanho * 0.6} color={colors.crosta} strokeWidth={1.75} />
    </View>
  );
}

const styles = StyleSheet.create({
  ilustracao: {
    overflow: 'hidden',
  },
  azulejo: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.tile,
  },
});
