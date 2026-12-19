import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, fontFamily, radius, spacing, typography } from '@/theme';

import type { FormReceita } from '../../form-state';
import { LIMITE_LINK_VIDEO, LIMITE_TITULO, maximoDoCampo } from '../../limites';
import { rotuloCategoria } from '../../formatters';
import { CATEGORIAS } from '../../types';
import { RecipeIcon } from '../recipe-icon';
import { FieldError, FieldLabel, TextField } from './field';
import { useFormContext } from './form-context';

const ICON_SIZE = 50;
const POR_FILEIRA = 5;
const FILEIRAS = Array.from({ length: Math.ceil(CATEGORIAS.length / POR_FILEIRA) }, (_, i) =>
  CATEGORIAS.slice(i * POR_FILEIRA, (i + 1) * POR_FILEIRA),
);
/** Cantos do ícone mais redondos, para a borda de seleção ficar rente a ele, sem vão nas laterais. */
const ICON_RADIUS = 0.24;
const RING_PADDING = 2;
const RING_BORDER = 3;

type GeneralSectionProps = {
  form: FormReceita;
  onMudar: (mudanca: Partial<FormReceita>) => void;
};

export function GeneralSection({ form, onMudar }: GeneralSectionProps) {
  const { erros, registrarBloco, registrarFoco } = useFormContext();

  return (
    <View style={styles.card}>
      <Text role="heading" style={styles.title}>
        Dados gerais
      </Text>

      <View ref={(bloco) => registrarBloco('categoria', bloco)} style={styles.group}>
        <FieldLabel texto="Ícone e categoria (obrigatório)" />
        <View style={styles.icons} role="radiogroup" aria-label="Ícone e categoria, obrigatório">
          {FILEIRAS.map((fileira, indiceDaFileira) => (
            <View key={fileira[0]} style={styles.row}>
              {fileira.map((categoria, i) => {
                const checked = form.icone === categoria;
                return (
                  <Pressable
                    key={categoria}
                    ref={
                      indiceDaFileira === 0 && i === 0
                        ? (alvo) => registrarFoco('categoria', alvo)
                        : undefined
                    }
                    role="radio"
                    accessibilityLabel={rotuloCategoria(categoria)}
                    accessibilityHint={erros.categoria}
                    accessibilityState={{ checked }}
                    aria-checked={checked}
                    onPress={() => onMudar({ icone: categoria })}
                    style={({ pressed }) => [styles.option, pressed && styles.pressed]}>
                    <View style={[styles.ring, checked && styles.checkedRing]} aria-hidden>
                      <RecipeIcon
                        icone={categoria}
                        categoria={categoria}
                        tamanho={ICON_SIZE}
                        raio={ICON_RADIUS}
                      />
                    </View>
                    <Text style={[styles.optionText, checked && styles.checkedText]}>
                      {rotuloCategoria(categoria)}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          ))}
        </View>
        <FieldError mensagem={erros.categoria} />
      </View>

      <TextField
        campo="titulo"
        rotulo="Título da receita (obrigatório)"
        placeholder="Ex: Pão de leite macio"
        maxLength={maximoDoCampo(LIMITE_TITULO, form.titulo)}
        value={form.titulo}
        onChangeText={(titulo) => onMudar({ titulo })}
      />
      <TextField
        campo="videoUrl"
        rotulo="Link do vídeo de referência"
        opcional
        placeholder="Cole o link do vídeo"
        keyboardType="url"
        inputMode="url"
        autoCapitalize="none"
        autoCorrect={false}
        maxLength={maximoDoCampo(LIMITE_LINK_VIDEO, form.videoUrl)}
        value={form.videoUrl}
        onChangeText={(videoUrl) => onMudar({ videoUrl })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.md,
    padding: spacing.lg,
    backgroundColor: colors.papel,
    borderWidth: 1,
    borderColor: colors.borda,
    borderRadius: radius.card,
  },
  title: {
    ...typography.sectionTitle,
    color: colors.chocolate,
  },
  group: {
    gap: spacing.xs,
  },
  icons: {
    gap: spacing.md,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  option: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.xs,
  },
  ring: {
    padding: RING_PADDING,
    borderWidth: RING_BORDER,
    borderColor: 'transparent',
    // Concêntrico com o ícone: o raio dele mais o que vem entre os dois.
    borderRadius: ICON_SIZE * ICON_RADIUS + RING_PADDING + RING_BORDER,
  },
  checkedRing: {
    borderColor: colors.morangoDoce,
  },
  pressed: {
    opacity: 0.7,
  },
  optionText: {
    ...typography.label,
    textAlign: 'center',
    color: colors.chocolate,
  },
  checkedText: {
    fontFamily: fontFamily.bodyExtraBold,
    color: colors.morangoDoce,
  },
});
