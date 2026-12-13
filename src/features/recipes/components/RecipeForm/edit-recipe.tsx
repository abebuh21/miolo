import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { obterReceita } from '@/db/recipes-repository';
import { useAuth } from '@/features/auth/auth-provider';
import { registrarAviso } from '@/lib/log';
import { colors, layout, radius, spacing, typography } from '@/theme';

import type { Receita } from '../../types';
import { fecharFormulario, RecipeForm } from './recipe-form';

type Bloqueio = 'nativa' | 'inexistente' | 'lixeira' | 'falha';

const MENSAGENS: Record<Bloqueio, { titulo: string; texto: string }> = {
  nativa: {
    titulo: 'Receitas do catálogo não podem ser editadas',
    texto: 'Elas ficam sempre como vieram. Só as receitas que você criou podem ser mudadas.',
  },
  inexistente: {
    titulo: 'Receita não encontrada',
    texto: 'Ela pode ter sido apagada. Volte e escolha outra receita.',
  },
  lixeira: {
    titulo: 'Esta receita está na lixeira',
    texto: 'Para editar, ela precisa ser restaurada primeiro.',
  },
  falha: {
    titulo: 'Não deu para abrir a receita',
    texto: 'O app não conseguiu ler os dados guardados no aparelho. Volte e tente de novo.',
  },
};

/** RN04: o formulário só abre para uma receita criada pelo usuário, mesmo por link direto. */
export function EditRecipe({ id }: { id: number }) {
  const db = useSQLiteContext();
  const { usuarioId } = useAuth();
  // `undefined`: ainda lendo.
  const [leitura, setLeitura] = useState<{ receita: Receita } | { bloqueio: Bloqueio }>();

  useEffect(() => {
    let cancelada = false;

    obterReceita(db, usuarioId, id)
      .then((receita) => {
        if (cancelada) return;
        if (!receita) setLeitura({ bloqueio: 'inexistente' });
        else if (receita.origem !== 'usuario') setLeitura({ bloqueio: 'nativa' });
        else if (receita.excluidaEm) setLeitura({ bloqueio: 'lixeira' });
        else setLeitura({ receita });
      })
      .catch((erro) => {
        registrarAviso('Não foi possível ler a receita.', erro);
        if (!cancelada) setLeitura({ bloqueio: 'falha' });
      });

    return () => {
      cancelada = true;
    };
  }, [db, usuarioId, id]);

  if (leitura && 'receita' in leitura) {
    return <RecipeForm key={leitura.receita.id} modo="editar" receita={leitura.receita} />;
  }

  return <Blocked bloqueio={leitura?.bloqueio} />;
}

function Blocked({ bloqueio }: { bloqueio?: Bloqueio }) {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: insets.top + spacing.xl,
          paddingBottom: insets.bottom + spacing.xl,
          paddingLeft: insets.left + spacing.xl,
          paddingRight: insets.right + spacing.xl,
        },
      ]}>
      {bloqueio ? (
        <View style={styles.message}>
          <Text role="heading" style={styles.title}>
            {MENSAGENS[bloqueio].titulo}
          </Text>
          <Text style={styles.text}>{MENSAGENS[bloqueio].texto}</Text>
          <Pressable
            role="button"
            onPress={fecharFormulario}
            style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
            <Text style={styles.buttonText}>Voltar</Text>
          </Pressable>
        </View>
      ) : (
        <ActivityIndicator
          size="large"
          color={colors.morangoDoce}
          accessibilityLabel="Carregando receita"
        />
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
    flexGrow: 1,
    justifyContent: 'center',
  },
  message: {
    width: '100%',
    maxWidth: layout.maxBarWidth,
    alignSelf: 'center',
    alignItems: 'center',
    gap: spacing.lg,
  },
  title: {
    ...typography.title,
    textAlign: 'center',
    color: colors.morangoDoce,
  },
  text: {
    ...typography.message,
    textAlign: 'center',
    color: colors.textoMedio,
  },
  button: {
    alignSelf: 'stretch',
    minHeight: 60,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.morangoDoce,
    borderRadius: radius.full,
  },
  pressed: {
    opacity: 0.7,
  },
  buttonText: {
    ...typography.button,
    color: colors.papel,
  },
});
