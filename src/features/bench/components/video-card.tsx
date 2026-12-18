import { ExternalLink, Play } from 'lucide-react-native';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';

import { useToast } from '@/components/toast';
import { linkDeVideoValido, origemDoVideo } from '@/features/recipes/video-link';
import { colors, layout, radius, spacing, typography } from '@/theme';

const CIRCULO = 44;
const AUMENTO_MAXIMO_DA_FONTE = 1.4;

export const AVISO_DE_FALHA = 'Não deu para abrir o vídeo.';

type VideoCardProps = {
  /** O que a receita guarda. Se não for um link `http` ou `https`, o card não aparece. */
  url: string | null | undefined;
};

/** "Assistir ao vídeo": abre o link da receita fora do app. */
export function VideoCard({ url }: VideoCardProps) {
  const mostrarAviso = useToast();
  const link = linkDeVideoValido(url);
  if (!link) return null;

  const destino = origemDoVideo(link) === 'youtube' ? 'Abre no YouTube' : 'Abre no navegador';

  const abrir = async () => {
    try {
      await Linking.openURL(link);
    } catch {
      // O link não vai para o aviso nem para log.
      mostrarAviso(AVISO_DE_FALHA);
    }
  };

  return (
    <Pressable
      role="link"
      accessibilityLabel="Assistir ao vídeo"
      accessibilityHint={destino}
      onPress={abrir}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View aria-hidden style={styles.circle}>
        <Play size={20} strokeWidth={3} color={colors.morangoDoce} fill={colors.morangoDoce} />
      </View>
      <View style={styles.texts}>
        <Text maxFontSizeMultiplier={AUMENTO_MAXIMO_DA_FONTE} style={styles.title}>
          Assistir ao vídeo
        </Text>
        <Text maxFontSizeMultiplier={AUMENTO_MAXIMO_DA_FONTE} style={styles.subtitle}>
          {destino}
        </Text>
      </View>
      <View aria-hidden style={styles.linkIcon}>
        <ExternalLink size={22} strokeWidth={2.5} color={colors.morangoDoce} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    alignSelf: 'stretch',
    // Aproxima do card de quantidade logo abaixo (a coluna da Bancada separa por spacing.xl).
    marginBottom: -spacing.sm,
    minHeight: layout.touchTarget,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    backgroundColor: colors.papel,
    borderWidth: 1,
    borderColor: colors.borda,
    borderRadius: radius.card,
  },
  pressed: {
    opacity: 0.7,
  },
  circle: {
    width: CIRCULO,
    height: CIRCULO,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.morangoClaro,
    borderRadius: radius.full,
  },
  linkIcon: {
    marginRight: spacing.sm,
  },
  texts: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    ...typography.tab,
    color: colors.chocolate,
  },
  subtitle: {
    ...typography.fieldHint,
    color: colors.textoMedio,
  },
});
