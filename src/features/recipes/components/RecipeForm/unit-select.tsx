import { Check, ChevronDown } from 'lucide-react-native';
import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, layout, radius, spacing, typography } from '@/theme';

import { UNIDADES_INGREDIENTE, type UnidadeIngrediente } from '../../types';
import { FIELD_HEIGHT, FieldError, FieldLabel } from './field';
import { useFormContext } from './form-context';

type UnitSelectProps = {
  campo: string;
  descricao: string;
  valor: UnidadeIngrediente;
  onEscolher: (unidade: UnidadeIngrediente) => void;
};

export function UnitSelect({ campo, descricao, valor, onEscolher }: UnitSelectProps) {
  const insets = useSafeAreaInsets();
  const { erros, registrarBloco, registrarFoco } = useFormContext();
  const [aberto, setAberto] = useState(false);
  const erro = erros[campo];
  const fechar = () => setAberto(false);

  return (
    <View ref={(bloco) => registrarBloco(campo, bloco)} style={styles.field}>
      <FieldLabel texto="Unidade" />
      <Pressable
        ref={(alvo) => registrarFoco(campo, alvo)}
        role="button"
        accessibilityLabel={`${descricao}: ${valor}`}
        accessibilityHint={erro ?? 'Abre a lista de unidades'}
        onPress={() => setAberto(true)}
        style={({ pressed }) => [styles.select, pressed && styles.pressed]}>
        <Text style={styles.value}>{valor}</Text>
        <View aria-hidden>
          <ChevronDown size={20} strokeWidth={3} color={colors.textoSuave} />
        </View>
      </Pressable>
      <FieldError mensagem={erro} />

      <Modal
        visible={aberto}
        transparent
        animationType="fade"
        statusBarTranslucent
        navigationBarTranslucent
        onRequestClose={fechar}>
        <View style={styles.overlay}>
          <Pressable
            style={styles.scrim}
            onPress={fechar}
            focusable={false}
            tabIndex={-1}
            aria-hidden
            importantForAccessibility="no"
          />
          <View
            style={[styles.sheet, { paddingBottom: insets.bottom + spacing.md }]}
            role="dialog"
            aria-label="Escolher unidade"
            accessibilityViewIsModal>
            <Text role="heading" style={styles.title}>
              Unidade
            </Text>
            <ScrollView role="radiogroup">
              {UNIDADES_INGREDIENTE.map((unidade) => {
                const checked = unidade === valor;
                return (
                  <Pressable
                    key={unidade}
                    role="radio"
                    accessibilityState={{ checked }}
                    aria-checked={checked}
                    onPress={() => {
                      onEscolher(unidade);
                      fechar();
                    }}
                    style={({ pressed }) => [styles.option, pressed && styles.pressed]}>
                    <Text style={styles.value}>{unidade}</Text>
                    {checked && (
                      <View aria-hidden>
                        <Check size={20} strokeWidth={3} color={colors.morangoDoce} />
                      </View>
                    )}
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: spacing.xs,
  },
  select: {
    minHeight: FIELD_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.papel,
    borderWidth: 1,
    borderColor: colors.borda,
    borderRadius: radius.tile,
  },
  value: {
    ...typography.input,
    flexShrink: 1,
    color: colors.chocolate,
  },
  pressed: {
    opacity: 0.7,
  },
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  scrim: {
    ...StyleSheet.absoluteFill,
    backgroundColor: `${colors.cacau}99`,
  },
  sheet: {
    width: '100%',
    maxWidth: layout.maxBarWidth,
    maxHeight: '80%',
    alignSelf: 'center',
    gap: spacing.sm,
    paddingTop: spacing.xl,
    paddingHorizontal: spacing.xl,
    backgroundColor: colors.papel,
    borderTopLeftRadius: radius.sheet,
    borderTopRightRadius: radius.sheet,
  },
  title: {
    ...typography.sectionTitle,
    color: colors.chocolate,
  },
  option: {
    minHeight: layout.touchTarget,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
  },
});
