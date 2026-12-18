import type { LucideIcon } from 'lucide-react-native';
import { Animated, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, layout, radius, spacing, typography } from '@/theme';

import { SheetHandle, useArrastoParaFechar } from './sheet-handle';

export type AcaoDaFolha = {
  rotulo: string;
  Icone?: LucideIcon;
  destrutiva?: boolean;
  aoTocar: () => void;
};

type FolhaDeAcoesProps = {
  visivel: boolean;
  titulo: string;
  acoes: AcaoDaFolha[];
  onFechar: () => void;
};

/** Lista de ações que sobe do rodapé. O "Cancelar" vem sempre no fim; a barrinha do topo também fecha. */
export function FolhaDeAcoes({ visivel, titulo, acoes, onFechar }: FolhaDeAcoesProps) {
  return (
    <Modal
      visible={visivel}
      transparent
      animationType="slide"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={onFechar}>
      <Folha titulo={titulo} acoes={acoes} onFechar={onFechar} />
    </Modal>
  );
}

function Folha({ titulo, acoes, onFechar }: Omit<FolhaDeAcoesProps, 'visivel'>) {
  const insets = useSafeAreaInsets();
  const { arrasto, fechar, gestos, aoPressionar, aoTocar } = useArrastoParaFechar(onFechar);

  return (
      <View style={styles.overlay}>
        <Pressable
          style={styles.fundo}
          onPress={onFechar}
          aria-hidden
          focusable={false}
          importantForAccessibility="no"
        />
        <Animated.View
          style={[
            styles.folha,
            { paddingBottom: insets.bottom + spacing.lg, transform: [{ translateY: arrasto }] },
          ]}
          accessibilityViewIsModal
          role="dialog"
          aria-label={titulo}
          onAccessibilityEscape={fechar}>
          <SheetHandle gestos={gestos} onPressIn={aoPressionar} onPress={aoTocar} />
          <Text role="heading" style={styles.titulo}>
            {titulo}
          </Text>
          {acoes.map(({ rotulo, Icone, destrutiva, aoTocar }) => (
            <Pressable
              key={rotulo}
              accessibilityRole="button"
              accessibilityLabel={rotulo}
              onPress={aoTocar}
              style={({ pressed }) => [styles.acao, pressed && styles.pressionada]}>
              {Icone && (
                <Icone
                  size={22}
                  strokeWidth={2.5}
                  color={destrutiva ? colors.morangoDoce : colors.chocolate}
                />
              )}
              <Text style={[styles.rotulo, destrutiva && styles.rotuloDestrutivo]}>{rotulo}</Text>
            </Pressable>
          ))}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Cancelar"
            onPress={onFechar}
            style={({ pressed }) => [styles.cancelar, pressed && styles.pressionada]}>
            <Text style={styles.rotulo}>Cancelar</Text>
          </Pressable>
        </Animated.View>
      </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  fundo: {
    ...StyleSheet.absoluteFill,
    backgroundColor: `${colors.cacau}99`,
  },
  folha: {
    gap: spacing.xs,
    paddingHorizontal: layout.sheetPadding,
    backgroundColor: colors.papel,
    borderTopLeftRadius: radius.sheet,
    borderTopRightRadius: radius.sheet,
  },
  titulo: {
    ...typography.title,
    fontSize: 22,
    marginBottom: spacing.sm,
    color: colors.chocolate,
  },
  acao: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: radius.tile,
  },
  cancelar: {
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.sm,
    borderWidth: 2,
    borderColor: colors.borda,
    borderRadius: radius.full,
  },
  pressionada: {
    backgroundColor: colors.creme,
  },
  rotulo: {
    ...typography.modalButton,
    color: colors.chocolate,
  },
  rotuloDestrutivo: {
    color: colors.morangoDoce,
  },
});
