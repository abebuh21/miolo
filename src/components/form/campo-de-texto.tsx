import { CircleAlert, Eye, EyeOff, Info } from 'lucide-react-native';
import { forwardRef, useState, type ComponentRef } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';

import { colors, radius, spacing, typography } from '@/theme';

const ALTURA = 52;
const ALVO_MINIMO = 44;

type CampoDeTextoProps = Omit<TextInputProps, 'style' | 'secureTextEntry'> & {
  rotulo: string;
  erro?: string;
  dica?: string;
  /** Campo de senha: ganha o botão de mostrar e ocultar. */
  senha?: boolean;
  somenteLeitura?: boolean;
  style?: StyleProp<ViewStyle>;
};

export const CampoDeTexto = forwardRef<ComponentRef<typeof TextInput>, CampoDeTextoProps>(
  function CampoDeTexto({ rotulo, erro, dica, senha, somenteLeitura, style, ...props }, ref) {
    const [visivel, setVisivel] = useState(false);

    return (
      <View style={[styles.campo, style]}>
        <Text style={styles.rotulo}>{rotulo}</Text>
        <View>
          <TextInput
            ref={ref}
            accessibilityLabel={rotulo}
            accessibilityHint={erro ?? dica}
            aria-invalid={!!erro}
            placeholderTextColor={colors.textoSuave}
            secureTextEntry={senha && !visivel}
            editable={!somenteLeitura}
            autoCapitalize="none"
            autoCorrect={false}
            style={[
              styles.entrada,
              senha && styles.comBotao,
              somenteLeitura && styles.leitura,
              erro ? styles.invalido : null,
            ]}
            {...props}
          />
          {senha && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={visivel ? 'Ocultar senha' : 'Mostrar senha'}
              onPress={() => setVisivel((atual) => !atual)}
              hitSlop={4}
              style={styles.olho}>
              {visivel ? (
                <EyeOff size={22} color={colors.textoMedio} />
              ) : (
                <Eye size={22} color={colors.textoMedio} />
              )}
            </Pressable>
          )}
        </View>
        {erro ? (
          <View style={styles.erro} accessibilityLiveRegion="polite" role="alert">
            <View style={styles.erroIcone} aria-hidden>
              <CircleAlert size={16} strokeWidth={2.75} color={colors.morangoDoce} />
            </View>
            <Text style={styles.erroTexto}>{erro}</Text>
          </View>
        ) : dica ? (
          <View style={styles.linhaDaDica}>
            <View style={styles.erroIcone} aria-hidden>
              <Info size={16} strokeWidth={2.75} color={colors.textoSuave} />
            </View>
            <Text style={styles.dica}>{dica}</Text>
          </View>
        ) : null}
      </View>
    );
  },
);

const styles = StyleSheet.create({
  campo: {
    gap: spacing.xs,
  },
  rotulo: {
    ...typography.fieldLabel,
    color: colors.chocolate,
  },
  entrada: {
    ...typography.input,
    minHeight: ALTURA,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    color: colors.chocolate,
    backgroundColor: colors.papel,
    borderWidth: 1,
    borderColor: colors.borda,
    borderRadius: radius.tile,
  },
  comBotao: {
    paddingRight: ALVO_MINIMO + spacing.md,
  },
  leitura: {
    backgroundColor: colors.miolo,
    color: colors.textoMedio,
  },
  invalido: {
    borderWidth: 2,
    borderColor: colors.morangoDoce,
  },
  olho: {
    position: 'absolute',
    right: spacing.xs,
    top: (ALTURA - ALVO_MINIMO) / 2,
    width: ALVO_MINIMO,
    height: ALVO_MINIMO,
    alignItems: 'center',
    justifyContent: 'center',
  },
  erro: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  erroIcone: {
    paddingTop: 2,
  },
  erroTexto: {
    ...typography.fieldHint,
    flex: 1,
    color: colors.morangoDoce,
  },
  linhaDaDica: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  dica: {
    flex: 1,
    ...typography.fieldHint,
    color: colors.textoSuave,
  },
});
