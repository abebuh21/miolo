import { StyleSheet, View } from 'react-native';

import { FUNDOS_RECEITA, ICONES_RECEITA, type IconeReceita } from '../icons';
import type { Categoria } from '../types';

/** Ilustração de cada categoria, para as receitas sem uma própria. */
const DA_CATEGORIA: Record<Categoria, IconeReceita> = {
  paes: 'pao-de-leite-macio',
  tortas: 'torta-de-limao',
  bolos: 'bolo-de-cenoura',
  doces: 'brigadeiro',
  fit: 'salada-de-quinoa',
  'primeiros-passos': 'ovo-mexido',
  massas: 'espaguete-ao-sugo',
  salgados: 'coxinha',
  sopas: 'canja-de-galinha',
  outros: 'geleia-de-morango',
};

/** Raio do azulejo desenhado dentro das ilustrações: 14,4 em um viewBox de 120. */
const RAIO_DA_ILUSTRACAO = 0.12;

export function temIlustracao(icone: string): icone is IconeReceita {
  return Object.prototype.hasOwnProperty.call(ICONES_RECEITA, icone);
}

function desenhoDe(icone: string, categoria: Categoria): IconeReceita {
  return temIlustracao(icone) ? icone : DA_CATEGORIA[categoria];
}

/** Cor de fundo do azulejo, para áreas maiores que o próprio ícone. */
export function corDoFundo(icone: string, categoria: Categoria): string {
  return FUNDOS_RECEITA[desenhoDe(icone, categoria)];
}

type RecipeIconProps = {
  /** Slug da ilustração. Receitas do usuário não têm uma e usam a da categoria. */
  icone: string;
  categoria: Categoria;
  tamanho: number;
  /** Raio dos cantos, em fração do tamanho. Sem ele, o do azulejo desenhado. */
  raio?: number;
};

export function RecipeIcon({ icone, categoria, tamanho, raio = RAIO_DA_ILUSTRACAO }: RecipeIconProps) {
  const Ilustracao = ICONES_RECEITA[desenhoDe(icone, categoria)];

  return (
    <View
      aria-hidden
      style={[
        styles.ilustracao,
        { width: tamanho, height: tamanho, borderRadius: tamanho * raio },
      ]}>
      <Ilustracao width={tamanho} height={tamanho} />
    </View>
  );
}

const styles = StyleSheet.create({
  ilustracao: {
    overflow: 'hidden',
  },
});
