import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { colors, radius, spacing, typography } from '@/theme';

type BotaoProps = {
  rotulo: string;
  onPress: () => void;
  variante?: 'primario' | 'secundario';
  carregando?: boolean;
  desabilitado?: boolean;
  dica?: string;
  style?: StyleProp<ViewStyle>;
};

export function Botao({
  rotulo,
  onPress,
  variante = 'primario',
  carregando = false,
  desabilitado = false,
  dica,
  style,
}: BotaoProps) {
  const primario = variante === 'primario';
  const inativo = desabilitado || carregando;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={rotulo}
      accessibilityHint={dica}
      accessibilityState={{ disabled: inativo, busy: carregando }}
      disabled={inativo}
      onPress={onPress}
      style={({ pressed }) => [
        styles.botao,
        primario ? styles.primario : styles.secundario,
        desabilitado && styles.desabilitado,
        pressed && styles.pressionado,
        style,
      ]}>
      {carregando ? (
        <ActivityIndicator color={primario ? colors.papel : colors.chocolate} />
      ) : (
        <Text style={[styles.texto, primario ? styles.textoPrimario : styles.textoSecundario]}>
          {rotulo}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  botao: {
    minHeight: 52,
    paddingHorizontal: spacing.xxl,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.button,
  },
  primario: {
    backgroundColor: colors.morangoDoce,
  },
  secundario: {
    backgroundColor: colors.creme,
    borderWidth: 2,
    borderColor: colors.borda,
  },
  desabilitado: {
    opacity: 0.55,
  },
  pressionado: {
    opacity: 0.85,
  },
  texto: {
    ...typography.button,
    textAlign: 'center',
  },
  textoPrimario: {
    color: colors.papel,
  },
  textoSecundario: {
    color: colors.chocolate,
  },
});
