import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, layout, radius, spacing, typography } from '@/theme';

type Acao = { rotulo: string; onPress: () => void };

type BenchMessageProps = {
  titulo: string;
  texto: string;
  acao: Acao;
  /** Segundo botão, com menos destaque. */
  alternativa?: Acao;
};

export function BenchMessage({ titulo, texto, acao, alternativa }: BenchMessageProps) {
  return (
    <View style={styles.container}>
      <Text role="heading" style={styles.title}>
        {titulo}
      </Text>
      <Text style={styles.text}>{texto}</Text>
      <Pressable
        role="button"
        onPress={acao.onPress}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
        <Text style={styles.buttonText}>{acao.rotulo}</Text>
      </Pressable>
      {alternativa && (
        <Pressable
          role="button"
          onPress={alternativa.onPress}
          style={({ pressed }) => [styles.link, pressed && styles.pressed]}>
          <Text style={styles.linkText}>{alternativa.rotulo}</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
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
  buttonText: {
    ...typography.button,
    color: colors.papel,
  },
  link: {
    minHeight: layout.touchTarget,
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
  },
  linkText: {
    ...typography.fieldLabel,
    textDecorationLine: 'underline',
    color: colors.morangoDoce,
  },
  pressed: {
    opacity: 0.7,
  },
});
