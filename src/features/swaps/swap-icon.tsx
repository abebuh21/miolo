import { StyleSheet, View } from 'react-native';

import { registrarAviso } from '@/lib/log';
import { colors, radius } from '@/theme';

import { ICONES_TROCA, type IconeTroca } from './icons';

function temIcone(slug: string): slug is IconeTroca {
  return Object.prototype.hasOwnProperty.call(ICONES_TROCA, slug);
}

/** Decorativo: o nome do ingrediente sempre aparece ao lado. */
export function SwapIcon({ slug, tamanho }: { slug: string; tamanho: number }) {
  const Icone = temIcone(slug) ? ICONES_TROCA[slug] : null;
  if (!Icone && __DEV__) registrarAviso(`Troca sem ícone: "${slug}".`);

  return (
    <View
      aria-hidden
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[styles.tile, { width: tamanho, height: tamanho }]}>
      {Icone && <Icone width={tamanho} height={tamanho} />}
    </View>
  );
}

// Sem ícone, sobra o círculo liso.
const styles = StyleSheet.create({
  tile: {
    overflow: 'hidden',
    backgroundColor: colors.miolo,
    borderRadius: radius.full,
  },
});
