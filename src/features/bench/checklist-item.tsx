import { Check } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View, type TextLayoutEvent } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import Svg, { Line, Path } from 'react-native-svg';

import { orientarUnidade } from '@/features/calculator/discrete-units';
import { formatarQuantidade } from '@/features/calculator/format-quantity';
import type { Ingrediente } from '@/features/recipes/types';
import { colors, layout, radius, spacing, typography } from '@/theme';

const DURACAO = 200;

type LinhaDoTexto = TextLayoutEvent['nativeEvent']['lines'][number];

type ChecklistItemProps = {
  /** Já com a quantidade escalada. */
  ingrediente: Ingrediente;
  marcado: boolean;
  onAlternar: () => void;
  /** Ausente quando o ingrediente não permite o cálculo reverso. */
  onCalcular?: () => void;
  /** Como escrever e como ler a quantidade no lugar do padrão (medidas caseiras). Só muda a apresentação. */
  apresentacao?: { texto: string; falado: string };
};

export function ChecklistItem({
  ingrediente,
  marcado,
  onAlternar,
  onCalcular,
  apresentacao,
}: ChecklistItemProps) {
  const { nome, quantidade, unidade, escala, substituto } = ingrediente;
  const texto = apresentacao?.texto ?? formatarQuantidade(quantidade, unidade);
  const quantidadeFalada = apresentacao?.falado ?? texto;
  const orientacao =
    unidade === 'un' && quantidade !== null ? orientarUnidade(nome, quantidade) : null;
  // "A gosto" já não depende do rendimento.
  const fixo = !escala && quantidade !== null;

  const rotulo = [
    nome,
    quantidadeFalada,
    orientacao,
    fixo ? 'não muda com o rendimento' : null,
    substituto ? `Substituto testado: ${substituto}` : null,
  ]
    .filter((parte) => parte !== null)
    .join(', ');

  // O reanimated já pula a animação quando o sistema pede menos movimento.
  const progresso = useSharedValue(marcado ? 1 : 0);
  useEffect(() => {
    progresso.set(withTiming(marcado ? 1 : 0, { duration: DURACAO }));
  }, [marcado, progresso]);

  const preenchimento = useAnimatedStyle(() => ({
    opacity: progresso.get(),
    transform: [{ scale: 0.5 + progresso.get() / 2 }],
  }));

  return (
    <View>
      <View style={styles.row}>
        <Pressable
          accessibilityRole="checkbox"
          accessibilityState={{ checked: marcado }}
          aria-checked={marcado}
          accessibilityLabel={rotulo}
          onPress={onAlternar}
          style={({ pressed }) => [styles.toggle, pressed && styles.pressed]}>
          <View style={styles.box}>
            <Animated.View style={[styles.boxFill, preenchimento]}>
              <Check size={16} strokeWidth={3.4} color={colors.papel} />
            </Animated.View>
          </View>
          <View style={styles.text}>
            <StruckName nome={nome} marcado={marcado} />
            {substituto && <Text style={styles.note}>Substituto testado: {substituto}</Text>}
            {orientacao && (
              <Text style={[styles.guidance, marcado && styles.dimmed]}>{orientacao}</Text>
            )}
            {fixo && (
              <View style={styles.fixed}>
                <Text style={styles.fixedText}>não muda com o rendimento</Text>
              </View>
            )}
          </View>
        </Pressable>
        {onCalcular ? (
          <Pressable
            role="button"
            accessibilityLabel={`Calcular por ${nome}: ${quantidadeFalada}`}
            accessibilityHint="Abre o cálculo pelo que você tem"
            onPress={onCalcular}
            style={({ pressed }) => [styles.quantity, styles.tappable, pressed && styles.pressed]}>
            <Text style={styles.quantityText}>{texto}</Text>
          </Pressable>
        ) : (
          // A quantidade já está no rótulo da caixa de seleção.
          <View aria-hidden importantForAccessibility="no-hide-descendants" style={styles.quantity}>
            <Text style={styles.quantityText}>{texto}</Text>
          </View>
        )}
      </View>
      <Svg width="100%" height={1} aria-hidden>
        {/* Em React Native, borda tracejada em um lado só não funciona. */}
        <Line x1="0" y1="0.5" x2="100%" y2="0.5" stroke={colors.borda} strokeDasharray="4 4" />
      </Svg>
    </View>
  );
}

/** O nome, com um risco feito à mão sobre cada linha, do tamanho dela, quando marcado. */
function StruckName({ nome, marcado }: { nome: string; marcado: boolean }) {
  const [tamanho, setTamanho] = useState({ width: 0, height: 0 });
  const [linhas, setLinhas] = useState<LinhaDoTexto[]>([]);

  const progresso = useSharedValue(marcado ? 1 : 0);
  useEffect(() => {
    progresso.set(withTiming(marcado ? 1 : 0, { duration: DURACAO }));
  }, [marcado, progresso]);

  const revelar = useAnimatedStyle(() => ({ width: tamanho.width * progresso.get() }));

  return (
    <View
      style={styles.nameWrapper}
      onLayout={({ nativeEvent: { layout: medida } }) =>
        setTamanho({ width: medida.width, height: medida.height })
      }>
      <Text
        onTextLayout={({ nativeEvent }) => setLinhas(nativeEvent.lines)}
        style={[styles.name, marcado && styles.nameChecked]}>
        {nome}
      </Text>
      <Animated.View pointerEvents="none" style={[styles.strike, revelar]}>
        <Svg width={tamanho.width} height={tamanho.height}>
          {linhas.map((linha, indice) => (
            <Path
              key={indice}
              d={risco(linha.x, linha.width, linha.y + linha.height / 2)}
              stroke={colors.morango}
              strokeWidth={2.6}
              strokeLinecap="round"
              fill="none"
            />
          ))}
        </Svg>
      </Animated.View>
    </View>
  );
}

/** A curva do protótipo, esticada para a largura de uma linha do texto. */
function risco(inicio: number, largura: number, meio: number) {
  const x = (fracao: number) => inicio + largura * fracao;
  return [
    `M${x(0.01)} ${meio + 1}`,
    `C${x(0.2)} ${meio - 3} ${x(0.4)} ${meio + 3} ${x(0.6)} ${meio - 1}`,
    `C${x(0.8)} ${meio - 5} ${x(0.9)} ${meio + 1} ${x(0.99)} ${meio - 2}`,
  ].join(' ');
}

const styles = StyleSheet.create({
  row: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.sm,
  },
  toggle: {
    flex: 1,
    minWidth: 0,
    alignSelf: 'stretch',
    minHeight: layout.touchTarget,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xl,
    paddingVertical: spacing.sm,
  },
  box: {
    width: 28,
    height: 28,
    backgroundColor: colors.papel,
    borderWidth: 2,
    borderColor: colors.caramelo,
    borderRadius: 9,
  },
  boxFill: {
    position: 'absolute',
    top: -2,
    left: -2,
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.manjericao,
    borderRadius: 9,
  },
  text: {
    flex: 1,
    minWidth: 0,
    gap: spacing.xs / 2,
  },
  nameWrapper: {
    alignSelf: 'flex-start',
  },
  name: {
    ...typography.switchLabel,
    fontSize: 16,
    color: colors.chocolate,
  },
  // Cor mais suave, e não opacidade, para manter o contraste.
  nameChecked: {
    color: colors.textoSuave,
  },
  strike: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    overflow: 'hidden',
  },
  note: {
    ...typography.fieldHint,
    color: colors.textoSuave,
  },
  guidance: {
    ...typography.fieldHint,
    color: colors.folhaEscura,
  },
  dimmed: {
    color: colors.textoSuave,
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
  // A quantidade não encolhe: quem cede espaço e quebra de linha é o nome.
  quantity: {
    flexShrink: 0,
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
  quantityText: {
    ...typography.tab,
    textAlign: 'center',
    color: colors.chocolate,
  },
});
