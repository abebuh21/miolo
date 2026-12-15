import { Cloud, CloudAlert, CloudCheck } from 'lucide-react-native';
import { useEffect } from 'react';
import { AccessibilityInfo, Platform, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '@/theme';

import { useSincronizacao } from '../sincronizacao-provider';
import { textoDaSituacao, textoForaDoLimite, tomDaSituacao } from '../textos';

// O desenho muda junto com a cor, para quem não distingue vermelho de verde.
const ICONES = {
  boa: { Icone: CloudCheck, cor: colors.folhaEscura, fundo: colors.salviaClara },
  ruim: { Icone: CloudAlert, cor: colors.morangoDoce, fundo: colors.morangoClaro },
  neutra: { Icone: Cloud, cor: colors.textoSuave, fundo: colors.creme },
};

/** Seção do Perfil, só para contas da nuvem. Informa; a sincronização é automática. */
export function CopiaNaNuvem() {
  const sincronizacao = useSincronizacao();
  const texto = sincronizacao ? textoDaSituacao(sincronizacao, new Date()) : null;

  // No Android a região viva anuncia; o iOS não tem isso.
  useEffect(() => {
    if (texto && Platform.OS === 'ios') AccessibilityInfo.announceForAccessibility(texto);
  }, [texto]);

  if (!sincronizacao) return null;
  const { foraDoLimite } = sincronizacao;
  const { Icone, cor, fundo } = ICONES[tomDaSituacao(sincronizacao)];

  return (
    <View style={styles.cartao}>
      <View style={styles.cabecalho}>
        <View style={[styles.icone, { backgroundColor: fundo }]} aria-hidden>
          <Icone size={20} strokeWidth={2.5} color={cor} />
        </View>
        <View style={styles.textos}>
          <Text role="heading" style={styles.titulo}>
            Sincronização
          </Text>
          <Text accessibilityLiveRegion="polite" style={styles.texto}>
            {texto}
          </Text>
        </View>
      </View>
      {foraDoLimite > 0 && <Text style={styles.aviso}>{textoForaDoLimite(foraDoLimite)}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  cartao: {
    gap: spacing.sm,
    padding: spacing.lg,
    backgroundColor: colors.papel,
    borderWidth: 1,
    borderColor: colors.borda,
    borderRadius: radius.card,
  },
  cabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  // O mesmo círculo dos ícones das linhas do Perfil; o fundo acompanha o estado.
  icone: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
  },
  textos: {
    flex: 1,
  },
  titulo: {
    ...typography.cardTitle,
    color: colors.chocolate,
  },
  texto: {
    ...typography.body,
    color: colors.textoMedio,
  },
  aviso: {
    ...typography.fieldHint,
    color: colors.morangoDoce,
  },
});
