import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { obterReceita } from '@/db/recipes-repository';
import { colors, layout, spacing, typography } from '@/theme';

type ProvisionalRecipeProps = {
  id: string;
  aviso: string;
};

/** Tela mínima das rotas de receita enquanto as telas definitivas não existem. */
export function ProvisionalRecipe({ id, aviso }: ProvisionalRecipeProps) {
  const db = useSQLiteContext();
  const insets = useSafeAreaInsets();
  // `undefined`: ainda lendo. `null`: não encontrada.
  const [titulo, setTitulo] = useState<string | null>();

  useEffect(() => {
    let cancelada = false;

    obterReceita(db, Number(id))
      .then((receita) => {
        if (!cancelada) setTitulo(receita?.titulo ?? null);
      })
      .catch((erro) => {
        console.warn('Não foi possível ler a receita.', erro);
        if (!cancelada) setTitulo(null);
      });

    return () => {
      cancelada = true;
    };
  }, [db, id]);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        {
          paddingBottom: insets.bottom + spacing.xl,
          paddingLeft: insets.left + spacing.xl,
          paddingRight: insets.right + spacing.xl,
        },
      ]}>
      {titulo === undefined ? (
        <ActivityIndicator color={colors.morangoDoce} accessibilityLabel="Carregando receita" />
      ) : (
        <>
          <Text role="heading" style={styles.title}>
            {titulo ?? 'Receita não encontrada'}
          </Text>
          {titulo !== null && <Text style={styles.text}>{aviso}</Text>}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.creme,
  },
  content: {
    width: '100%',
    maxWidth: layout.maxContentWidth + spacing.xl * 2,
    alignSelf: 'center',
    gap: spacing.md,
    paddingTop: spacing.xl,
  },
  title: {
    ...typography.title,
    color: colors.chocolate,
  },
  text: {
    ...typography.body,
    color: colors.chocolate,
  },
});
