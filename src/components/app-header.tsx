import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AvatarPlaceholder } from '@/components/avatar-placeholder';
import { LogoHorizontal } from '@/components/brand';
import { useAuth } from '@/features/auth/auth-provider';
import { colors, spacing, typography } from '@/theme';

// Posições do Figma, contadas do topo e das bordas da área de conteúdo. O avatar fica 6 px
// abaixo do que está lá.
const LOGO_WIDTH = 158;
const LOGO_TOP = 9;
const LOGO_LEFT = 18;
const TAGLINE_LEFT = 33;
const AVATAR_TOP = 24;

/** Já respeita a safe area superior: a tela não deve somar outro espaço em cima. */
export function AppHeader() {
  const insets = useSafeAreaInsets();
  const { usuario } = useAuth();

  return (
    <View style={[styles.header, { paddingTop: insets.top + LOGO_TOP }]}>
      <View>
        <View style={styles.logo} pointerEvents="none">
          <LogoHorizontal width={LOGO_WIDTH} />
        </View>
        <Text role="heading" style={styles.tagline}>
          Receitas para assar hoje
        </Text>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={usuario ? `Perfil de ${usuario.nome}` : 'Perfil'}
        accessibilityHint="Abre o seu perfil"
        onPress={() => router.push('/perfil')}
        style={styles.avatar}>
        <AvatarPlaceholder nome={usuario?.nome} fotoUri={usuario?.fotoUri} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  logo: {
    marginLeft: LOGO_LEFT - spacing.xl,
  },
  tagline: {
    ...typography.tagline,
    color: colors.textoSuave,
    marginLeft: TAGLINE_LEFT - spacing.xl,
    // O subtítulo sobe para o respiro que sobra embaixo do desenho da logo.
    marginTop: -10,
    marginBottom: -2,
  },
  avatar: {
    marginTop: AVATAR_TOP - LOGO_TOP,
  },
});
