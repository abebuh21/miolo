import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Line } from 'react-native-svg';

import { orientarUnidade } from '@/features/calculator/discrete-units';
import { formatarQuantidade } from '@/features/calculator/format-quantity';
import { escalarIngredientes } from '@/features/calculator/scale';
import type { Ingrediente } from '@/features/recipes/types';
import { colors, layout, radius, spacing, typography } from '@/theme';

type IngredientListProps = {
  ingredientes: Ingrediente[];
  fator: number;
  /** Recebe o id do ingrediente tocado, para o cálculo reverso. */
  onCalcular: (id: number) => void;
};

/** RF07: só dá para calcular a partir do que escala e tem quantidade. */
const permiteCalculo = ({ escala, quantidade }: Ingrediente) => escala && quantidade !== null;

export function IngredientList({ ingredientes, fator, onCalcular }: IngredientListProps) {
  return (
    <View>
      {/* TODO(checklist): "Separe na bancada", com o que já foi separado (issue #8). */}
      <Text role="heading" style={styles.title}>
        Ingredientes
      </Text>
      {ingredientes.some(permiteCalculo) && (
        <Text style={styles.hint}>Toque na quantidade para calcular pelo que você tem.</Text>
      )}
      {escalarIngredientes(ingredientes, fator).map((ingrediente) => (
        <Row
          key={ingrediente.id}
          ingrediente={ingrediente}
          onCalcular={permiteCalculo(ingrediente) ? () => onCalcular(ingrediente.id) : undefined}
        />
      ))}
    </View>
  );
}

function Row({ ingrediente, onCalcular }: { ingrediente: Ingrediente; onCalcular?: () => void }) {
  const { nome, quantidade, unidade, escala, substituto } = ingrediente;
  const texto = formatarQuantidade(quantidade, unidade);
  const orientacao =
    unidade === 'un' && quantidade !== null ? orientarUnidade(nome, quantidade) : null;
  // "A gosto" já não depende do rendimento.
  const fixo = !escala && quantidade !== null;

  const notas = [
    orientacao,
    fixo ? 'não muda com o rendimento' : null,
    substituto ? `Substituto testado: ${substituto}` : null,
  ].filter((nota) => nota !== null);

  return (
    <View>
      <View style={styles.row}>
        {/* Com botão, a quantidade é lida por ele, e não junto com o nome. */}
        <View
          accessible
          accessibilityLabel={[nome, ...(onCalcular ? [] : [texto]), ...notas].join(', ')}
          style={styles.text}>
          <Text style={styles.name}>{nome}</Text>
          {substituto && <Text style={styles.note}>Substituto testado: {substituto}</Text>}
          {orientacao && <Text style={styles.guidance}>{orientacao}</Text>}
          {fixo && (
            <View style={styles.fixed}>
              <Text style={styles.fixedText}>não muda com o rendimento</Text>
            </View>
          )}
        </View>
        {onCalcular ? (
          <Pressable
            role="button"
            accessibilityLabel={`${nome}: ${texto}`}
            accessibilityHint="Toque para calcular pelo que você tem"
            onPress={onCalcular}
            style={({ pressed }) => [styles.quantity, styles.tappable, pressed && styles.pressed]}>
            <Text style={styles.quantityText}>{texto}</Text>
          </Pressable>
        ) : (
          <View aria-hidden importantForAccessibility="no-hide-descendants" style={styles.quantity}>
            <Text style={styles.quantityText}>{texto}</Text>
          </View>
        )}
      </View>
      <DashedLine />
    </View>
  );
}

/** Em React Native, borda tracejada em um lado só não funciona; por isso o SVG. */
function DashedLine() {
  return (
    <Svg width="100%" height={1} aria-hidden>
      <Line x1="0" y1="0.5" x2="100%" y2="0.5" stroke={colors.borda} strokeDasharray="4 4" />
    </Svg>
  );
}

const styles = StyleSheet.create({
  title: {
    ...typography.sectionTitle,
    marginBottom: spacing.sm,
    color: colors.chocolate,
  },
  row: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
  },
  text: {
    flex: 1,
    gap: spacing.xs / 2,
  },
  name: {
    ...typography.switchLabel,
    fontSize: 16,
    color: colors.chocolate,
  },
  note: {
    ...typography.fieldHint,
    color: colors.textoSuave,
  },
  guidance: {
    ...typography.fieldHint,
    color: colors.folhaEscura,
  },
  fixed: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    backgroundColor: colors.salviaClara,
    borderRadius: radius.full,
  },
  fixedText: {
    ...typography.badge,
    color: colors.folhaEscura,
  },
  quantity: {
    minWidth: 60,
    maxWidth: '45%',
    minHeight: layout.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    backgroundColor: colors.miolo,
    borderWidth: 1,
    borderColor: colors.miolo,
    borderRadius: 14,
  },
  // A borda tracejada avisa que dá para tocar.
  tappable: {
    borderStyle: 'dashed',
    borderColor: colors.caramelo,
  },
  pressed: {
    opacity: 0.7,
  },
  hint: {
    ...typography.fieldHint,
    marginBottom: spacing.xs,
    color: colors.textoSuave,
  },
  quantityText: {
    ...typography.tab,
    textAlign: 'center',
    color: colors.chocolate,
  },
});
