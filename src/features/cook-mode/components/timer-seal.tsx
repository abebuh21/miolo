import { StyleSheet, Text, View } from 'react-native';

import { colors, fontFamily } from '@/theme';

import { formatarRelogio } from '../timer';
import { useRelogioDoPasso } from '../use-active-prep';

const AUMENTO_MAXIMO_DA_FONTE = 1.3;

/**
 * O selo do timer do passo, no alto da gaveta: "09:42 rodando", "09:42 pausado" ou "Tempo!". Não
 * aparece sem timer ou com o timer parado. Não é região viva: o leitor de tela não o lê a cada segundo.
 */
export function SeloDoTimer() {
  const timer = useRelogioDoPasso();
  if (!timer || timer.status === 'parado') return null;

  const terminou = timer.status === 'terminado';
  const texto = terminou
    ? 'Tempo!'
    : `${formatarRelogio(timer.restanteMs)} ${timer.status === 'pausado' ? 'pausado' : 'rodando'}`;

  return (
    <View style={[styles.selo, terminou && styles.aviso]}>
      {!terminou && <View style={styles.ponto} aria-hidden />}
      <Text
        numberOfLines={1}
        maxFontSizeMultiplier={AUMENTO_MAXIMO_DA_FONTE}
        style={[styles.texto, terminou && styles.textoDoAviso]}>
        {texto}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  selo: {
    flexShrink: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 5,
    paddingLeft: 10,
    paddingRight: 12,
    backgroundColor: colors.miolo,
    borderRadius: 16,
  },
  aviso: {
    backgroundColor: colors.morango,
  },
  ponto: {
    width: 8,
    height: 8,
    backgroundColor: colors.morango,
    borderRadius: 4,
  },
  texto: {
    fontFamily: fontFamily.bodyExtraBold,
    fontSize: 13,
    lineHeight: 18,
    color: colors.chocolate,
  },
  textoDoAviso: {
    color: colors.papel,
  },
});
