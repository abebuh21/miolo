import { router } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '@/theme';

type CabecalhoProps = {
  titulo: string;
  onVoltar?: () => void;
  /** Para telas que são abas: só o título. */
  semVoltar?: boolean;
};

/** Botão redondo de voltar e título. Não soma a safe area: a tela decide o espaçamento. */
export function CabecalhoComVoltar({ titulo, onVoltar, semVoltar }: CabecalhoProps) {
  return (
    <View style={styles.linha}>
      {!semVoltar && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Voltar"
          onPress={onVoltar ?? (() => (router.canGoBack() ? router.back() : router.replace('/')))}
          style={styles.voltar}>
          <ArrowLeft size={22} strokeWidth={2.75} color={colors.papel} />
        </Pressable>
      )}
      <Text role="heading" style={styles.titulo}>
        {titulo}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  voltar: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
    backgroundColor: colors.morangoDoce,
  },
  titulo: {
    ...typography.title,
    fontSize: 26,
    flex: 1,
    color: colors.morangoDoce,
  },
});
