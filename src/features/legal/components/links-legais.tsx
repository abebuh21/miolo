import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, layout, spacing, typography } from '@/theme';

const LINKS = [
  { rotulo: 'Termos de uso', rota: '/termos' },
  { rotulo: 'Política de privacidade', rota: '/privacidade' },
] as const;

/** Rodapé discreto do login e do cadastro. */
export function LinksLegais() {
  return (
    <View style={styles.linha}>
      {LINKS.map(({ rotulo, rota }) => (
        <Pressable
          key={rota}
          accessibilityRole="link"
          accessibilityLabel={rotulo}
          onPress={() => router.push(rota)}
          style={styles.alvo}>
          <Text style={styles.texto}>{rotulo}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  linha: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    columnGap: spacing.xl,
  },
  alvo: {
    minHeight: layout.touchTarget,
    justifyContent: 'center',
    flexShrink: 1,
  },
  texto: {
    ...typography.fieldHint,
    textAlign: 'center',
    textDecorationLine: 'underline',
    color: colors.textoMedio,
  },
});
