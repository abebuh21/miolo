import { Image } from 'expo-image';
import { ArrowLeft } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, layout, radius, spacing, typography } from '@/theme';

import { CAPA_ALTURA, CapaDaRecuperacao } from '../art/capa-da-recuperacao';

/** Ilustrações exportadas do Figma (telas A5 Login e A6 Cadastro), com as medidas de lá. */
const FAIXAS = {
  morango: {
    arte: require('@/assets/auth/login.svg'),
    altura: 300,
    cor: colors.morango,
    /** Quanto o cartão claro sobe por cima da ilustração. */
    sobreposicao: 38,
    descricao: 'Miolo. Receitas para assar hoje',
  },
  folha: {
    arte: require('@/assets/auth/cadastro.svg'),
    altura: 250,
    cor: colors.manjericao,
    sobreposicao: 36,
    descricao: undefined,
  },
  // Capa própria da recuperação de senha, desenhada no app (crosta, pão com dúvida e cadeado).
  recuperar: {
    arte: null,
    altura: CAPA_ALTURA,
    cor: colors.crosta,
    sobreposicao: 36,
    descricao: undefined,
  },
};

const LARGURA_DO_FIGMA = 390;
/** O desenho já tem uma folga no topo; só o que passar dela precisa descer. */
const FOLGA_DO_TOPO = 24;

type AuthShellProps = {
  /** `morango` para entrar; `folha` para criar a conta; `recuperar` para a nova senha. */
  tom: keyof typeof FAIXAS;
  /** Título no topo, com botão de voltar. */
  titulo?: string;
  onVoltar?: () => void;
  children: ReactNode;
};

/** Faixa ilustrada e, por cima, o cartão claro onde ficam os campos. */
export function AuthShell({ tom, titulo, onVoltar, children }: AuthShellProps) {
  const insets = useSafeAreaInsets();
  const { arte, altura, cor, sobreposicao, descricao } = FAIXAS[tom];
  const topo = Math.max(0, insets.top - FOLGA_DO_TOPO);

  return (
    <View style={[styles.raiz, { backgroundColor: cor }]}>
      <KeyboardAvoidingView behavior="padding" style={styles.raiz}>
        <ScrollView
          contentContainerStyle={styles.conteudo}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}>
          <View style={[styles.faixa, { paddingTop: topo }]}>
            <View style={styles.moldura}>
              {arte ? (
                <Image
                  source={arte}
                  style={[styles.arte, { aspectRatio: LARGURA_DO_FIGMA / altura }]}
                  contentFit="contain"
                  accessible={!!descricao}
                  accessibilityLabel={descricao}
                  aria-hidden={!descricao}
                />
              ) : (
                <CapaDaRecuperacao />
              )}
              {titulo ? (
                <View style={styles.cabecalho}>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="Voltar"
                    onPress={onVoltar}
                    style={styles.voltar}>
                    <ArrowLeft size={22} strokeWidth={2.75} color={colors.chocolate} />
                  </Pressable>
                  <Text role="heading" style={styles.titulo}>
                    {titulo}
                  </Text>
                </View>
              ) : null}
            </View>
          </View>
          <View style={[styles.cartao, { marginTop: -sobreposicao }]}>{children}</View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  raiz: {
    flex: 1,
  },
  conteudo: {
    flexGrow: 1,
  },
  faixa: {
    alignItems: 'center',
  },
  moldura: {
    width: '100%',
    maxWidth: layout.maxBarWidth,
  },
  arte: {
    width: '100%',
  },
  cabecalho: {
    position: 'absolute',
    top: 29,
    left: 20,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  voltar: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
    backgroundColor: colors.creme,
  },
  titulo: {
    ...typography.title,
    fontSize: 28,
    lineHeight: 36,
    flexShrink: 1,
    color: colors.creme,
  },
  cartao: {
    flexGrow: 1,
    gap: spacing.lg,
    paddingHorizontal: spacing.xxl,
    paddingTop: spacing.xxxl,
    paddingBottom: spacing.xxxl,
    backgroundColor: colors.creme,
    borderTopLeftRadius: radius.sheet,
    borderTopRightRadius: radius.sheet,
  },
});
