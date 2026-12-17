import { Check } from 'lucide-react-native';
import { useEffect, useMemo, useState } from 'react';
import {
  Animated,
  FlatList,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  PanResponder,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SearchField } from '@/features/recipes/components/search-field';
import { colors, fontFamily, layout, radius, spacing, typography } from '@/theme';

import { IngredientIcon } from './ingredient-icon';
import {
  filtrarIngredientes,
  mesmoIngrediente,
  nomeParaExibir,
  type OpcaoDeIngrediente,
} from './ingredient-list';

const ICONE = 44;
const ALTURA_DA_LINHA = 52;
/** Só as linhas à vista são montadas: cada uma desenha um ícone em SVG. */
const LINHAS_INICIAIS = 8;

type IngredientSheetProps = {
  visivel: boolean;
  ingredientes: readonly OpcaoDeIngrediente[];
  /** O ingrediente em uso, marcado na lista. */
  selecionado: string;
  onEscolher: (nome: string) => void;
  onFechar: () => void;
};

/** Folha de baixo com busca e a lista de ingredientes. Fecha arrastando a alça para baixo. */
export function IngredientSheet({ visivel, onFechar, ...resto }: IngredientSheetProps) {
  return (
    <Modal
      visible={visivel}
      transparent
      animationType="fade"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={onFechar}>
      <Folha onFechar={onFechar} {...resto} />
    </Modal>
  );
}

// O conteúdo só existe com a folha aberta, então a busca de uma abertura não vale para a seguinte.
function Folha({
  ingredientes,
  selecionado,
  onEscolher,
  onFechar,
}: Omit<IngredientSheetProps, 'visivel'>) {
  const insets = useSafeAreaInsets();
  // Com o teclado aberto, o Android soma a altura dele a `insets.bottom`.
  const [margemInferior] = useState(insets.bottom);
  const [tecladoAberto, setTecladoAberto] = useState(false);
  const [busca, setBusca] = useState('');
  const achados = useMemo(() => filtrarIngredientes(ingredientes, busca), [ingredientes, busca]);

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
    const voltar = () => Animated.spring(arrasto, { toValue: 0, useNativeDriver: true }).start();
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

  return (
    <>
      <View style={styles.fundo} />
      <KeyboardAvoidingView behavior="padding" style={styles.overlay}>
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={onFechar}
          aria-hidden
          focusable={false}
          importantForAccessibility="no"
        />
        <Animated.View
          style={[
            styles.folha,
            tecladoAberto && styles.folhaComTeclado,
            { transform: [{ translateY: arrasto }] },
          ]}
          accessibilityViewIsModal
          role="dialog"
          aria-label="Escolher ingrediente"
          onAccessibilityEscape={onFechar}>
          <View {...gesto.panHandlers}>
            {/* O toque fecha para quem usa leitor de tela e não consegue arrastar. */}
            <Pressable
              role="button"
              accessibilityLabel="Fechar"
              onPressIn={() => {
                setArrastou(false);
              }}
              onPress={() => {
                if (!arrastou) onFechar();
              }}
              style={styles.alca}>
              <View style={styles.barrinha} />
            </Pressable>
          </View>
          <View style={styles.cabecalho}>
            <Text role="heading" style={styles.titulo}>
              Escolher ingrediente
            </Text>
            <SearchField
              value={busca}
              placeholder="Buscar ingrediente"
              onChangeText={setBusca}
              style={styles.busca}
            />
          </View>
          <FlatList
            data={achados}
            keyExtractor={(item) => item.nome}
            style={styles.lista}
            contentContainerStyle={[
              styles.conteudo,
              { paddingBottom: tecladoAberto ? spacing.lg : margemInferior + spacing.xxxl },
            ]}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            initialNumToRender={LINHAS_INICIAIS}
            maxToRenderPerBatch={LINHAS_INICIAIS}
            windowSize={5}
            ListEmptyComponent={
              <Text accessibilityLiveRegion="polite" style={styles.vazio}>
                Nenhum ingrediente encontrado.
              </Text>
            }
            renderItem={({ item: { nome } }) => {
              const marcado = mesmoIngrediente(nome, selecionado);
              return (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={nomeParaExibir(nome)}
                  accessibilityState={{ selected: marcado }}
                  onPress={() => onEscolher(nome)}
                  style={({ pressed }) => [styles.linha, pressed && styles.pressionada]}>
                  <IngredientIcon nome={nome} tamanho={ICONE} redondo />
                  <Text style={styles.nome}>{nomeParaExibir(nome)}</Text>
                  {marcado && (
                    <View aria-hidden>
                      <Check size={20} strokeWidth={3.5} color={colors.morangoDoce} />
                    </View>
                  )}
                </Pressable>
              );
            }}
          />
        </Animated.View>
      </KeyboardAvoidingView>
    </>
  );
}

const styles = StyleSheet.create({
  fundo: {
    ...StyleSheet.absoluteFill,
    backgroundColor: `${colors.cacau}99`,
  },
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  folha: {
    flexShrink: 1,
    maxHeight: '83%',
    width: '100%',
    maxWidth: layout.maxBarWidth,
    alignSelf: 'center',
    backgroundColor: colors.papel,
    borderTopLeftRadius: radius.sheet,
    borderTopRightRadius: radius.sheet,
  },
  folhaComTeclado: {
    maxHeight: '100%',
  },
  alca: {
    minHeight: layout.touchTarget,
    justifyContent: 'center',
  },
  barrinha: {
    width: 50,
    height: 4,
    alignSelf: 'center',
    backgroundColor: colors.borda,
    borderRadius: radius.full,
  },
  cabecalho: {
    gap: spacing.md,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.md,
  },
  titulo: {
    ...typography.title,
    fontSize: 22,
    color: colors.chocolate,
  },
  // As cores do campo de valor: creme com borda sobre o papel.
  busca: {
    backgroundColor: colors.creme,
    borderWidth: 1,
    borderColor: colors.borda,
  },
  lista: {
    flexGrow: 0,
    flexShrink: 1,
  },
  conteudo: {
    paddingHorizontal: spacing.xl,
  },
  linha: {
    minHeight: Math.max(ALTURA_DA_LINHA, layout.touchTarget),
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.xs,
    borderRadius: radius.tile,
  },
  pressionada: {
    backgroundColor: colors.creme,
  },
  nome: {
    flex: 1,
    fontFamily: fontFamily.bodyExtraBold,
    fontSize: 16,
    lineHeight: 22,
    color: colors.chocolate,
  },
  vazio: {
    ...typography.message,
    paddingVertical: spacing.lg,
    textAlign: 'center',
    color: colors.textoSuave,
  },
});
