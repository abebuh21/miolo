import { useEffect, useMemo, useState } from 'react';
import {
  AccessibilityInfo,
  Animated,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  PanResponder,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { medidaPratica } from '@/features/calculator/discrete-units';
import {
  formatarMultiplicador,
  formatarNumero,
  formatarQuantidade,
} from '@/features/calculator/format-quantity';
import {
  calcularReverso,
  RENDIMENTO_MAXIMO,
  unidadesCompativeis,
  type UnidadeDisponivel,
} from '@/features/calculator/reverse';
import { escalarIngredientes, fatorDeEscala } from '@/features/calculator/scale';
import { lerNumero } from '@/features/recipes/form-state';
import { flexionarUnidade, formatarRendimento } from '@/features/recipes/formatters';
import type { Ingrediente, Receita } from '@/features/recipes/types';
import { colors, layout, radius, spacing, typography } from '@/theme';

type ReverseCalculatorSheetProps = {
  receita: Receita;
  ingrediente: Ingrediente;
  /** Recebe o novo rendimento. */
  onAplicar: (rendimento: number) => void;
  onFechar: () => void;
};

/** RF07: "tenho tanto deste ingrediente, quanto dá para fazer?" */
export function ReverseCalculatorSheet({
  receita,
  ingrediente,
  onAplicar,
  onFechar,
}: ReverseCalculatorSheetProps) {
  const insets = useSafeAreaInsets();
  // Com o teclado aberto, o Android soma a altura dele a `insets.bottom`.
  const [margemInferior] = useState(insets.bottom);
  const { rendimentoQtd: base, rendimentoUnidade: unidadeDoRendimento } = receita;
  const unidades = unidadesCompativeis(ingrediente.unidade);
  const [texto, setTexto] = useState('');
  const [unidade, setUnidade] = useState<UnidadeDisponivel>(unidades[0]);
  const [tecladoAberto, setTecladoAberto] = useState(false);

  useEffect(() => {
    const abriu = Keyboard.addListener('keyboardDidShow', () => setTecladoAberto(true));
    const fechou = Keyboard.addListener('keyboardDidHide', () => setTecladoAberto(false));
    return () => {
      abriu.remove();
      fechou.remove();
    };
  }, []);

  const { height: alturaDaTela } = useWindowDimensions();
  const [arrasto] = useState(() => new Animated.Value(0));
  // Na web, soltar um arrasto também dispara o toque na alça.
  const [arrastou, setArrastou] = useState(false);
  const gesto = useMemo(() => {
    const voltar = () =>
      Animated.spring(arrasto, { toValue: 0, useNativeDriver: true }).start();
    return PanResponder.create({
      // Captura só o arrasto para baixo; o toque simples continua indo para a alça.
      onMoveShouldSetPanResponderCapture: (_, { dx, dy }) => dy > 6 && dy > Math.abs(dx),
      onPanResponderGrant: () => {
        setArrastou(true);
      },
      onPanResponderMove: (_, { dy }) => arrasto.setValue(Math.max(0, dy)),
      onPanResponderRelease: (_, { dy, vy }) => {
        if (dy < 100 && vy < 0.8) return voltar();
        Animated.timing(arrasto, {
          toValue: alturaDaTela,
          duration: 180,
          useNativeDriver: true,
        }).start(onFechar);
      },
      onPanResponderTerminate: voltar,
    });
  }, [arrasto, alturaDaTela, onFechar]);

  const valor = lerNumero(texto);
  const resultado =
    valor === null
      ? null
      : calcularReverso({
          ingrediente,
          disponivel: valor,
          unidadeDisponivel: unidade,
          rendimentoBase: base,
          rendimentoUnidade: unidadeDoRendimento,
        });

  const erro =
    valor !== null && Number.isNaN(valor)
      ? 'Digite só números, como 500 ou 1,2.'
      : resultado && !resultado.ok
        ? resultado.mensagem
        : resultado?.ok && resultado.aviso === 'abaixoDoMinimo'
          ? `Com isso não dá para fazer nem 1 ${flexionarUnidade(1, unidadeDoRendimento)}. Informe uma quantidade maior.`
          : resultado?.ok && resultado.aviso === 'acimaDoMaximo'
            ? `Isso passa de ${formatarRendimento(RENDIMENTO_MAXIMO, unidadeDoRendimento)}, o máximo da Bancada. Informe uma quantidade menor.`
            : null;

  const calculo = !erro && resultado?.ok ? resultado : null;
  const inteiro = calculo?.rendimentoInteiro ?? null;
  const rendimento = inteiro ?? calculo?.rendimento ?? null;
  const fator = rendimento === null ? null : fatorDeEscala(rendimento, base);
  // Só vale mostrar o exato quando difere do inteiro na tela.
  const exato =
    calculo && inteiro !== null && calculo.rendimento - inteiro >= 0.05 ? calculo.rendimento : null;

  const comUnidade = (quantidade: number) =>
    `${formatarNumero(quantidade, 1)} ${flexionarUnidade(quantidade, unidadeDoRendimento)}`;

  const frase =
    rendimento === null || fator === null
      ? ''
      : [
          `Dá para fazer ${comUnidade(rendimento)} (${formatarMultiplicador(fator)}).`,
          exato !== null
            ? `Exato: ${comUnidade(exato)} · aproveita ${Math.round((calculo!.aproveitamento ?? 1) * 100)}% do que você tem.`
            : null,
        ]
          .filter(Boolean)
          .join('\n');

  const anuncio = erro ?? frase;
  // `accessibilityLiveRegion` só existe no Android.
  useEffect(() => {
    if (Platform.OS === 'ios' && anuncio) AccessibilityInfo.announceForAccessibility(anuncio);
  }, [anuncio]);

  const nome = ingrediente.nome
    .replace(/\s*\(.*?\)/g, '')
    .split(',')[0]
    .toLowerCase();
  const pergunta =
    ingrediente.unidade === 'un' ? `Quanto você tem de ${nome}?` : `Quanto de ${nome} você tem?`;
  const naReceita = formatarQuantidade(ingrediente.quantidade, ingrediente.unidade);
  const outros =
    fator === null
      ? []
      : escalarIngredientes(receita.ingredientes, fator).filter((i) => i.id !== ingrediente.id);

  return (
    <Modal
      visible
      transparent
      animationType="fade"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={onFechar}>
      <View style={styles.scrim} />
      <KeyboardAvoidingView
        behavior="padding"
        style={[styles.overlay, { paddingTop: insets.top + spacing.md }]}>
        {/* Mostra de onde a pessoa veio. Some quando a folha precisa do espaço. */}
        <Pressable
          style={styles.context}
          onPress={onFechar}
          focusable={false}
          tabIndex={-1}
          aria-hidden
          importantForAccessibility="no-hide-descendants">
          <Text style={styles.recipeName} numberOfLines={1}>
            {receita.titulo}
          </Text>
          <View style={styles.chosen}>
            <Text style={styles.chosenName} numberOfLines={1}>
              {ingrediente.nome}
            </Text>
            <Text style={styles.chosenQuantity}>{naReceita}</Text>
          </View>
        </Pressable>

        <Animated.View
          style={[
            styles.sheet,
            tecladoAberto && styles.sheetWithKeyboard,
            { transform: [{ translateY: arrasto }] },
          ]}
          role="dialog"
          aria-label={pergunta}
          accessibilityViewIsModal
          onAccessibilityEscape={onFechar}>
          <View {...gesto.panHandlers}>
            {/* O toque fecha para quem usa leitor de tela e não consegue arrastar. */}
            <Pressable
              role="button"
              accessibilityLabel="Fechar cálculo reverso"
              onPressIn={() => {
                setArrastou(false);
              }}
              onPress={() => {
                if (!arrastou) onFechar();
              }}
              style={styles.grabber}>
              <View style={styles.handle} />
              <Text style={styles.overline}>Cálculo reverso</Text>
            </Pressable>
          </View>
          <ScrollView
            style={styles.scroll}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.content}>
            <View>
              <Text role="heading" style={styles.title}>
                {pergunta}
              </Text>
              <Text style={styles.description}>
                A receita base usa {naReceita}. Ajustamos o resto na mesma proporção.
              </Text>
            </View>

            <View style={styles.field}>
              <Text style={styles.fieldLabel}>Tenho na despensa</Text>
              <View style={styles.fieldRow}>
                <TextInput
                  accessibilityLabel={`Quanto você tem de ${ingrediente.nome}, em ${unidade}`}
                  value={texto}
                  onChangeText={setTexto}
                  inputMode="decimal"
                  returnKeyType="done"
                  maxLength={8}
                  placeholder="0"
                  placeholderTextColor={colors.textoSuave}
                  style={styles.input}
                />
                {unidades.length === 1 ? (
                  <Text style={styles.fixedUnit}>{unidade}</Text>
                ) : (
                  <View role="radiogroup" aria-label="Unidade" style={styles.units}>
                    {unidades.map((opcao) => {
                      const checked = opcao === unidade;
                      return (
                        <Pressable
                          key={opcao}
                          role="radio"
                          accessibilityLabel={opcao}
                          accessibilityState={{ checked }}
                          aria-checked={checked}
                          onPress={() => setUnidade(opcao)}
                          style={({ pressed }) => [
                            styles.unit,
                            checked && styles.unitChecked,
                            pressed && styles.pressed,
                          ]}>
                          <Text style={[styles.unitText, checked && styles.unitTextChecked]}>
                            {opcao}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>
                )}
              </View>
            </View>

            {/* Sempre montada: o leitor de tela só anuncia mudanças numa área que já existe. */}
            <View accessibilityLiveRegion="polite" aria-live="polite">
              {erro ? (
                <Text style={styles.error}>{erro}</Text>
              ) : frase ? (
                <Text style={styles.sentence}>{frase}</Text>
              ) : null}
            </View>

            {rendimento !== null && fator !== null && (
              <View style={styles.result} aria-hidden importantForAccessibility="no-hide-descendants">
                <View style={[styles.resultColumn, styles.resultDivider]}>
                  <Text style={styles.resultLabel}>Fator de escala</Text>
                  <Text style={styles.resultValue}>{formatarMultiplicador(fator)}</Text>
                </View>
                <View style={styles.resultColumn}>
                  <Text style={styles.resultLabel}>Novo rendimento</Text>
                  <Text style={styles.resultValue}>
                    {inteiro === null ? '≈ ' : ''}
                    {formatarNumero(rendimento, 1)}
                  </Text>
                  <Text style={styles.resultUnit}>
                    {flexionarUnidade(rendimento, unidadeDoRendimento)}
                  </Text>
                </View>
              </View>
            )}

            {outros.length > 0 && (
              <View style={styles.others}>
                <Text role="heading" style={styles.othersTitle}>
                  O resto da receita fica assim
                </Text>
                <View style={styles.grid}>
                  {outros.map((outro) => (
                    <Other key={outro.id} ingrediente={outro} />
                  ))}
                </View>
              </View>
            )}
          </ScrollView>

          {/* Fora da rolagem: os botões ficam sempre à vista. */}
          <View
            style={[
              styles.footer,
              { paddingBottom: tecladoAberto ? spacing.lg : margemInferior + spacing.xxxl },
            ]}>
            <Pressable
              role="button"
              disabled={rendimento === null}
              accessibilityState={{ disabled: rendimento === null }}
              onPress={() => rendimento !== null && onAplicar(rendimento)}
              style={({ pressed }) => [
                styles.button,
                styles.primary,
                rendimento === null && styles.disabled,
                pressed && styles.pressed,
              ]}>
              <Text style={styles.primaryText}>Aplicar à receita</Text>
            </Pressable>
          </View>
        </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

function Other({ ingrediente }: { ingrediente: Ingrediente }) {
  const { nome, quantidade, unidade } = ingrediente;
  const texto = formatarQuantidade(quantidade, unidade);
  const pratica =
    unidade === 'un' && quantidade !== null ? medidaPratica(nome, quantidade) : null;

  return (
    <View
      accessible
      accessibilityLabel={[nome, texto, pratica].filter(Boolean).join(', ')}
      style={styles.other}>
      <Text style={styles.otherName}>{pratica ? `${nome} (${texto})` : nome}</Text>
      <Text style={styles.otherQuantity}>{pratica ?? texto}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  scrim: {
    ...StyleSheet.absoluteFill,
    backgroundColor: `${colors.cacau}B8`,
  },
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  context: {
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 0,
    overflow: 'hidden',
    width: '100%',
    maxWidth: layout.maxBarWidth,
    alignSelf: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.xl,
  },
  recipeName: {
    ...typography.recipeTitle,
    textAlign: 'center',
    color: colors.creme,
  },
  chosen: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.papel,
    borderWidth: 3,
    borderColor: colors.morango,
    borderRadius: radius.tile,
  },
  chosenName: {
    ...typography.itemTitle,
    flexShrink: 1,
    color: colors.chocolate,
  },
  chosenQuantity: {
    ...typography.tab,
    color: colors.chocolate,
  },
  sheet: {
    flexShrink: 1,
    // Deixa à vista o ingrediente escolhido.
    maxHeight: '83%',
    width: '100%',
    maxWidth: layout.maxBarWidth,
    alignSelf: 'center',
    backgroundColor: colors.papel,
    borderTopLeftRadius: radius.sheet,
    borderTopRightRadius: radius.sheet,
  },
  sheetWithKeyboard: {
    maxHeight: '100%',
  },
  grabber: {
    minHeight: layout.touchTarget,
    gap: spacing.lg,
    paddingTop: spacing.md,
    paddingHorizontal: layout.sheetPadding,
  },
  handle: {
    width: 50,
    height: 4,
    alignSelf: 'center',
    backgroundColor: colors.borda,
    borderRadius: radius.full,
  },
  scroll: {
    flexGrow: 0,
    flexShrink: 1,
  },
  content: {
    gap: spacing.md,
    paddingTop: spacing.xs,
    paddingBottom: spacing.lg,
    paddingHorizontal: layout.sheetPadding,
  },
  footer: {
    paddingTop: spacing.sm,
    paddingHorizontal: layout.sheetPadding,
  },
  overline: {
    ...typography.overline,
    color: colors.folhaEscura,
  },
  title: {
    ...typography.title,
    marginVertical: spacing.xs,
    color: colors.morangoDoce,
  },
  description: {
    ...typography.fieldHint,
    color: colors.textoSuave,
  },
  field: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderWidth: 2,
    borderColor: colors.morango,
    borderRadius: radius.card,
  },
  fieldLabel: {
    ...typography.overline,
    color: colors.textoSuave,
  },
  fieldRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  input: {
    ...typography.yieldNumber,
    flex: 1,
    minWidth: 0,
    padding: 0,
    color: colors.chocolate,
  },
  fixedUnit: {
    ...typography.sectionTitle,
    flexShrink: 1,
    color: colors.textoSuave,
  },
  units: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  unit: {
    minWidth: layout.touchTarget,
    minHeight: layout.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
    backgroundColor: colors.miolo,
    borderRadius: radius.full,
  },
  unitChecked: {
    backgroundColor: colors.morangoDoce,
  },
  unitText: {
    ...typography.tab,
    color: colors.chocolate,
  },
  unitTextChecked: {
    color: colors.papel,
  },
  result: {
    flexDirection: 'row',
    backgroundColor: colors.salviaClara,
    borderRadius: radius.card,
  },
  resultColumn: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  resultDivider: {
    borderRightWidth: 3,
    borderRightColor: colors.papel,
  },
  resultLabel: {
    ...typography.overline,
    color: colors.folhaEscura,
  },
  resultValue: {
    ...typography.screenTitle,
    color: colors.folhaEscura,
  },
  resultUnit: {
    ...typography.meta,
    color: colors.folhaEscura,
  },
  sentence: {
    ...typography.fieldLabel,
    color: colors.folhaEscura,
  },
  error: {
    ...typography.fieldLabel,
    color: colors.morangoDoce,
  },
  others: {
    gap: spacing.sm,
  },
  othersTitle: {
    ...typography.overline,
    color: colors.textoSuave,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  other: {
    flexGrow: 1,
    flexBasis: '45%',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.creme,
    borderRadius: radius.tile,
  },
  otherName: {
    ...typography.meta,
    color: colors.textoSuave,
  },
  otherQuantity: {
    ...typography.tab,
    color: colors.chocolate,
  },
  button: {
    minHeight: layout.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
  },
  primary: {
    minHeight: 60,
    backgroundColor: colors.morangoDoce,
  },
  primaryText: {
    ...typography.button,
    color: colors.papel,
  },
  disabled: {
    opacity: 0.4,
  },
  pressed: {
    opacity: 0.7,
  },
});
