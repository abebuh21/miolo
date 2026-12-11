import { type ComponentRef, forwardRef, type ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import type { Passo } from '@/features/recipes/types';
import { colors, fontFamily, spacing, typography } from '@/theme';

const CIRCULO = 44;

type TextRef = ComponentRef<typeof Text>;

type StepCardProps = {
  passo: Passo;
  numero: number;
  /** O que vem depois da instrução: o timer ou o aviso de que não há. */
  children?: ReactNode;
};

export const StepCard = forwardRef<TextRef, StepCardProps>(function StepCard({ passo, numero, children }, ref) {
  return (
    <View style={styles.card}>
      <ScrollView
        key={passo.id}
        contentContainerStyle={styles.conteudo}
        showsVerticalScrollIndicator={false}>
        <View style={styles.topo}>
          <View style={styles.circulo} aria-hidden>
            <Text style={styles.numero}>{numero}</Text>
          </View>
          <Text ref={ref} role="heading" style={styles.titulo}>
            {passo.titulo}
          </Text>
        </View>
        <Text style={styles.instrucao}>{passo.instrucao}</Text>
        {children}
      </ScrollView>
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.papel,
    borderRadius: 28,
    overflow: 'hidden',
  },
  conteudo: {
    gap: spacing.lg,
    padding: spacing.xl,
  },
  topo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  circulo: {
    width: CIRCULO,
    height: CIRCULO,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.morangoDoce,
    borderRadius: CIRCULO / 2,
  },
  numero: {
    ...typography.sectionTitle,
    color: colors.papel,
  },
  titulo: {
    ...typography.recipeTitle,
    flex: 1,
    color: colors.morangoDoce,
  },
  instrucao: {
    fontFamily: fontFamily.bodySemiBold,
    fontSize: 16,
    lineHeight: 26,
    color: colors.chocolate,
  },
});
