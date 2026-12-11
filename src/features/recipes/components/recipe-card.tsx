import { Bookmark, Pencil } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, layout, radius, spacing, typography } from '@/theme';

import {
  descreverReceita,
  formatarRendimento,
  rotuloCategoria,
  rotuloNivel,
  rotuloOrigem,
} from '../formatters';
import type { Nivel, ResumoReceita } from '../types';
import { corDoFundo, RecipeIcon, temIlustracao } from './recipe-icon';

const CORES_DO_NIVEL: Record<Nivel, string> = {
  facil: colors.nivelFacil,
  medio: colors.nivelMedio,
  dificil: colors.nivelDificil,
};

const COVER_HEIGHT = 113;
const COVER_ILLUSTRATION_SIZE = 128;
const COVER_ICON_SIZE = 96;
const LIST_ICON_SIZE = 70;
const SAVE_CIRCLE = 30;
const EDIT_CIRCLE = 40;
const REMOVE_CIRCLE = 48;

type RecipeCardProps = {
  receita: ResumoReceita;
  onAbrir: (id: number) => void;
  /** Salvar ou tirar em andamento: o botão fica desabilitado. */
  ocupada: boolean;
} & (
  | { variante: 'catalogo'; onSalvar: (id: number) => void; onRemover: (id: number) => void }
  | { variante: 'minhas'; onEditar: (id: number) => void; onRemover: (id: number) => void }
);

export function RecipeCard(props: RecipeCardProps) {
  return props.variante === 'catalogo' ? <CatalogCard {...props} /> : <MyRecipeCard {...props} />;
}

// Os botões de ação são irmãos da área que abre a receita, e não filhos dela:
// assim o leitor de tela consegue focar cada um separadamente.

function CatalogCard({
  receita,
  onAbrir,
  onSalvar,
  onRemover,
  ocupada,
}: Extract<RecipeCardProps, { variante: 'catalogo' }>) {
  const salva = receita.salvaEm !== null;
  const nivel = rotuloNivel(receita.nivel);
  const ilustrada = temIlustracao(receita.icone);

  return (
    <View style={styles.gridCard}>
      <Pressable
        role="button"
        accessibilityLabel={descreverReceita(receita)}
        onPress={() => onAbrir(receita.id)}
        style={({ pressed }) => [styles.gridMain, pressed && styles.pressed]}>
        <View
          style={[
            styles.cover,
            !ilustrada && styles.coverIcon,
            { backgroundColor: corDoFundo(receita.icone, receita.categoria) },
          ]}>
          <RecipeIcon
            icone={receita.icone}
            categoria={receita.categoria}
            tamanho={ilustrada ? COVER_ILLUSTRATION_SIZE : COVER_ICON_SIZE}
          />
          {receita.nivel && (
            <View style={[styles.level, { backgroundColor: CORES_DO_NIVEL[receita.nivel] }]}>
              <Text style={styles.levelText} maxFontSizeMultiplier={1.3}>
                {nivel}
              </Text>
            </View>
          )}
        </View>
        <View style={styles.gridText}>
          <Text style={styles.category}>{rotuloCategoria(receita.categoria)}</Text>
          <Text style={styles.gridTitle}>{receita.titulo}</Text>
          <Text style={styles.meta}>
            Rende {formatarRendimento(receita.rendimentoQtd, receita.rendimentoUnidade)}
          </Text>
        </View>
      </Pressable>

      <Pressable
        role="button"
        accessibilityLabel={salva ? `Salva: ${receita.titulo}` : `Salvar ${receita.titulo}`}
        accessibilityHint={salva ? 'Tira a receita do seu caderno' : undefined}
        disabled={ocupada}
        onPress={() => (salva ? onRemover(receita.id) : onSalvar(receita.id))}
        style={({ pressed }) => [styles.saveTarget, pressed && styles.pressed]}>
        <View style={styles.saveCircle}>
          <Bookmark
            size={16}
            strokeWidth={3.75}
            color={salva ? colors.morangoDoce : colors.crosta}
            fill={salva ? colors.morangoDoce : 'transparent'}
          />
        </View>
      </Pressable>
    </View>
  );
}

function MyRecipeCard({
  receita,
  onAbrir,
  onEditar,
  onRemover,
  ocupada,
}: Extract<RecipeCardProps, { variante: 'minhas' }>) {
  const doCatalogo = receita.origem === 'nativa';
  const detalhes = [
    rotuloCategoria(receita.categoria),
    formatarRendimento(receita.rendimentoQtd, receita.rendimentoUnidade),
    rotuloNivel(receita.nivel),
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <View style={styles.listCard}>
      <Pressable
        role="button"
        accessibilityLabel={descreverReceita(receita, true)}
        onPress={() => onAbrir(receita.id)}
        style={({ pressed }) => [styles.listMain, pressed && styles.pressed]}>
        <RecipeIcon icone={receita.icone} categoria={receita.categoria} tamanho={LIST_ICON_SIZE} />
        <View style={styles.listText}>
          <View style={[styles.origin, doCatalogo ? styles.originCatalog : styles.originUser]}>
            <Text
              style={[styles.originText, !doCatalogo && styles.originTextUser]}
              maxFontSizeMultiplier={1.3}>
              {rotuloOrigem(receita.origem)}
            </Text>
          </View>
          <Text style={styles.listTitle}>{receita.titulo}</Text>
          <Text style={styles.meta}>{detalhes}</Text>
        </View>
      </Pressable>

      {doCatalogo ? (
        <Pressable
          role="button"
          accessibilityLabel={`Tirar ${receita.titulo} do caderno`}
          disabled={ocupada}
          onPress={() => onRemover(receita.id)}
          style={({ pressed }) => [styles.removeButton, pressed && styles.pressed]}>
          <Bookmark size={22} color={colors.morangoDoce} fill={colors.morangoDoce} />
        </Pressable>
      ) : (
        <Pressable
          role="button"
          accessibilityLabel={`Editar ${receita.titulo}`}
          onPress={() => onEditar(receita.id)}
          style={({ pressed }) => [styles.editTarget, pressed && styles.pressed]}>
          <View style={styles.editCircle}>
            <Pencil size={20} strokeWidth={3} color={colors.chocolate} />
          </View>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.7,
  },
  gridCard: {
    flex: 1,
    overflow: 'hidden',
    backgroundColor: colors.papel,
    borderRadius: radius.card,
  },
  gridMain: {
    flex: 1,
  },
  cover: {
    height: COVER_HEIGHT,
    overflow: 'hidden',
    alignItems: 'center',
  },
  coverIcon: {
    justifyContent: 'flex-end',
    paddingBottom: spacing.xs,
  },
  level: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs / 2,
    borderRadius: radius.full,
  },
  levelText: {
    ...typography.badge,
    textTransform: 'uppercase',
    color: colors.chocolate,
  },
  gridText: {
    gap: spacing.xs,
    padding: spacing.md,
    paddingBottom: spacing.lg,
  },
  category: {
    ...typography.overline,
    color: colors.folhaEscura,
  },
  gridTitle: {
    ...typography.cardTitle,
    color: colors.chocolate,
  },
  meta: {
    ...typography.meta,
    color: colors.textoSuave,
  },
  saveTarget: {
    position: 'absolute',
    top: spacing.xs,
    right: spacing.xs,
    width: layout.touchTarget,
    height: layout.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveCircle: {
    width: SAVE_CIRCLE,
    height: SAVE_CIRCLE,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.papel,
    borderRadius: radius.full,
  },
  listCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingRight: spacing.md,
    backgroundColor: colors.papel,
    borderRadius: radius.card,
  },
  listMain: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    paddingRight: 0,
  },
  listText: {
    flex: 1,
    gap: spacing.xs,
  },
  origin: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs / 2,
    borderRadius: radius.full,
  },
  originCatalog: {
    backgroundColor: colors.miolo,
  },
  originUser: {
    backgroundColor: colors.salviaClara,
  },
  originText: {
    ...typography.badge,
    color: colors.chocolate,
  },
  originTextUser: {
    color: colors.folhaEscura,
  },
  listTitle: {
    ...typography.listTitle,
    color: colors.chocolate,
  },
  removeButton: {
    width: REMOVE_CIRCLE,
    height: REMOVE_CIRCLE,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.miolo,
    borderRadius: radius.full,
  },
  editTarget: {
    width: layout.touchTarget,
    height: layout.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editCircle: {
    width: EDIT_CIRCLE,
    height: EDIT_CIRCLE,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.miolo,
    borderRadius: radius.full,
  },
});
