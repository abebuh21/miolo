import { ArrowLeft, Clock, Pencil } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { formatarTempoTotal } from '@/features/calculator/time';
import { corDoFundo, RecipeIcon } from '@/features/recipes/components/recipe-icon';
import { rotuloNivel } from '@/features/recipes/formatters';
import type { Nivel, Receita } from '@/features/recipes/types';
import { colors, layout, radius, spacing, typography } from '@/theme';

import { VideoCard } from './video-card';

const TILE_WIDTH = 230;
const TILE_HEIGHT = 136;
const ICON_SIZE = 200;
const ICON_OFFSET = -38;

const CORES_DO_NIVEL: Record<Nivel, { fundo: string; texto: string }> = {
  facil: { fundo: colors.salviaClara, texto: colors.folhaEscura },
  medio: { fundo: colors.nivelMedio, texto: colors.cacau },
  dificil: { fundo: colors.nivelDificil, texto: colors.cacau },
};

type BenchHeaderProps = {
  receita: Receita;
  onVoltar: () => void;
  onEditar: () => void;
};

export function BenchHeader({ receita, onVoltar, onEditar }: BenchHeaderProps) {
  const { nivel, tempoTotalMin } = receita;
  const tempo = tempoTotalMin ? formatarTempoTotal(tempoTotalMin) : null;

  return (
    <View style={styles.container}>
      <View style={styles.top}>
        <RoundButton rotulo="Voltar" onPress={onVoltar}>
          <ArrowLeft size={22} strokeWidth={3} color={colors.papel} />
        </RoundButton>
        <View
          style={[styles.tile, { backgroundColor: corDoFundo(receita.icone, receita.categoria) }]}>
          <View style={styles.icon}>
            <RecipeIcon icone={receita.icone} categoria={receita.categoria} tamanho={ICON_SIZE} />
          </View>
        </View>
        {/* RN04: só receitas do usuário podem ser editadas. */}
        {receita.origem === 'usuario' ? (
          <RoundButton rotulo="Editar receita" onPress={onEditar}>
            <Pencil size={22} strokeWidth={3} color={colors.papel} />
          </RoundButton>
        ) : (
          <View style={styles.spacer} />
        )}
      </View>

      <Text role="heading" style={styles.title}>
        {receita.titulo}
      </Text>

      {(nivel || tempo) && (
        <View
          accessible
          accessibilityLabel={[rotuloNivel(nivel), tempo].filter(Boolean).join(' · ')}
          style={styles.badges}>
          {nivel && (
            <View style={[styles.badge, { backgroundColor: CORES_DO_NIVEL[nivel].fundo }]}>
              <Text style={[styles.level, { color: CORES_DO_NIVEL[nivel].texto }]}>
                {rotuloNivel(nivel)}
              </Text>
            </View>
          )}
          {tempo && (
            <View style={[styles.badge, styles.time]}>
              <Clock size={14} strokeWidth={3} color={colors.chocolate} />
              <Text style={styles.timeText}>{tempo}</Text>
            </View>
          )}
        </View>
      )}

      <VideoCard url={receita.videoUrl} />
    </View>
  );
}

type RoundButtonProps = {
  rotulo: string;
  onPress: () => void;
  children: React.ReactNode;
};

function RoundButton({ rotulo, onPress, children }: RoundButtonProps) {
  return (
    <Pressable
      role="button"
      accessibilityLabel={rotulo}
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: spacing.md,
  },
  top: {
    alignSelf: 'stretch',
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.lg,
  },
  button: {
    width: layout.touchTarget,
    height: layout.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.morango,
    borderRadius: radius.full,
  },
  spacer: {
    width: layout.touchTarget,
  },
  pressed: {
    opacity: 0.7,
  },
  // Em telas estreitas o azulejo encolhe, e a ilustração continua centralizada.
  tile: {
    flexShrink: 1,
    width: TILE_WIDTH,
    height: TILE_HEIGHT,
    marginTop: spacing.md,
    alignItems: 'center',
    overflow: 'hidden',
    borderTopLeftRadius: 68,
    borderTopRightRadius: 68,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  icon: {
    marginTop: ICON_OFFSET,
  },
  title: {
    ...typography.recipeTitle,
    textAlign: 'center',
    color: colors.morangoDoce,
  },
  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: spacing.xl,
  },
  badge: {
    minHeight: 30,
    minWidth: 92,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  level: {
    ...typography.counter,
    textTransform: 'uppercase',
  },
  time: {
    backgroundColor: colors.miolo,
  },
  timeText: {
    ...typography.counter,
    color: colors.chocolate,
  },
});
