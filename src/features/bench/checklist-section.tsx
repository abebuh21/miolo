import { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { escalarIngredientes } from '@/features/calculator/scale';
import { formatarMedida } from '@/features/measures/format';
import { medidaCaseiraDe } from '@/features/measures/home-measure';
import { descreverMedida } from '@/features/measures/spoken';
import { ML_POR_UNIDADE } from '@/features/measures/units';
import type { Ingrediente } from '@/features/recipes/types';
import { colors, layout, radius, spacing, typography } from '@/theme';

import { MeasureModeSelector } from './components/measure-mode-selector';
import { ChecklistItem } from './checklist-item';
import type { ModoDeMedida } from './measure-mode';
import { useChecklist } from './use-checklist';

type ChecklistSectionProps = {
  receitaId: number;
  ingredientes: Ingrediente[];
  fator: number;
  modo: ModoDeMedida;
  onMudarModo: (modo: ModoDeMedida) => void;
  /** Recebe o id do ingrediente tocado, para o cálculo reverso. */
  onCalcular: (id: number) => void;
};

/** Texto e fala da quantidade em medida caseira, ou `undefined` para ficar como a receita guarda. */
function apresentarEmMedidaCaseira({ quantidade, unidade, nome }: Ingrediente) {
  const medida = medidaCaseiraDe({ quantidade, unidade, nome });
  if (!medida) return undefined;
  return {
    texto: formatarMedida(medida.valor, medida.unidade, { semAproximacao: true }),
    falado: descreverMedida(medida.valor, medida.unidade),
  };
}

/** RF07: só dá para calcular a partir do que escala e tem quantidade. */
const permiteCalculo = ({ escala, quantidade }: Ingrediente) => escala && quantidade !== null;

export function ChecklistSection({
  receitaId,
  ingredientes,
  fator,
  modo,
  onMudarModo,
  onCalcular,
}: ChecklistSectionProps) {
  const { marcados, progresso, alternar, limpar } = useChecklist(receitaId, ingredientes);
  const { feitos, total, completo } = progresso;

  const titulo = (
    <Text role="heading" style={styles.title}>
      Separe na bancada
    </Text>
  );

  if (total === 0) {
    return (
      <View style={styles.empty}>
        {titulo}
        <Text style={styles.hint}>Esta receita ainda não tem ingredientes.</Text>
      </View>
    );
  }

  return (
    <View>
      <View style={styles.header}>
        {titulo}
        <Text
          accessibilityLiveRegion="polite"
          accessibilityLabel={`${feitos} de ${total} separados`}
          style={styles.counter}>
          {feitos} de {total}
        </Text>
      </View>
      <ProgressBar fracao={feitos / total} />
      {ingredientes.some(permiteCalculo) && (
        <Text style={styles.hint}>Toque na quantidade para calcular pelo que você tem.</Text>
      )}
      <MeasureModeSelector modo={modo} onMudar={onMudarModo} />
      {escalarIngredientes(ingredientes, fator).map((ingrediente) => (
        <ChecklistItem
          key={ingrediente.id}
          ingrediente={ingrediente}
          marcado={marcados.has(ingrediente.id)}
          onAlternar={() => alternar(ingrediente.id)}
          onCalcular={permiteCalculo(ingrediente) ? () => onCalcular(ingrediente.id) : undefined}
          apresentacao={modo === 'caseiras' ? apresentarEmMedidaCaseira(ingrediente) : undefined}
        />
      ))}
      {modo === 'caseiras' && (
        <Text style={styles.note}>
          {`Valores aproximados · 1 xícara = ${ML_POR_UNIDADE['xícara']} ml`}
        </Text>
      )}
      {/* Fica sempre montada para o leitor de tela anunciar quando o texto aparece. */}
      <View accessibilityLiveRegion="polite">
        {completo && <Text style={styles.done}>Tudo separado! Bora pra massa.</Text>}
      </View>
      {/* Depois da lista para não empurrar os itens ao aparecer. */}
      {feitos > 0 && (
        <Pressable
          role="button"
          accessibilityLabel="Limpar marcações"
          onPress={limpar}
          style={({ pressed }) => [styles.clear, pressed && styles.pressed]}>
          <Text style={styles.clearText}>Limpar</Text>
        </Pressable>
      )}
    </View>
  );
}

/** Só visual: o contador já diz o progresso ao leitor de tela. */
function ProgressBar({ fracao }: { fracao: number }) {
  const largura = useSharedValue(fracao);
  useEffect(() => {
    largura.set(withTiming(fracao, { duration: 250 }));
  }, [fracao, largura]);

  const estilo = useAnimatedStyle(() => ({ width: `${largura.get() * 100}%` }));

  return (
    <View aria-hidden importantForAccessibility="no-hide-descendants" style={styles.track}>
      <Animated.View style={[styles.fill, estilo]} />
    </View>
  );
}

const styles = StyleSheet.create({
  empty: {
    gap: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  title: {
    ...typography.sectionTitle,
    flexShrink: 1,
    color: colors.chocolate,
  },
  counter: {
    ...typography.fieldLabel,
    color: colors.folhaEscura,
  },
  track: {
    height: 4,
    marginVertical: spacing.sm,
    overflow: 'hidden',
    backgroundColor: colors.borda,
    borderRadius: radius.full,
  },
  fill: {
    height: '100%',
    backgroundColor: colors.manjericao,
    borderRadius: radius.full,
  },
  hint: {
    ...typography.fieldHint,
    marginBottom: spacing.xs,
    color: colors.textoSuave,
  },
  note: {
    ...typography.fieldHint,
    marginTop: spacing.sm,
    color: colors.textoSuave,
  },
  done: {
    ...typography.tab,
    marginTop: spacing.md,
    textAlign: 'center',
    color: colors.folhaEscura,
  },
  clear: {
    minHeight: layout.touchTarget,
    minWidth: layout.touchTarget,
    alignSelf: 'center',
    justifyContent: 'center',
    marginTop: spacing.xs,
    paddingHorizontal: spacing.lg,
  },
  clearText: {
    ...typography.fieldLabel,
    textDecorationLine: 'underline',
    color: colors.textoSuave,
  },
  pressed: {
    opacity: 0.7,
  },
});
