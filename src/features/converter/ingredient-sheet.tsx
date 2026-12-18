import { Check } from 'lucide-react-native';
import { useEffect, useMemo, useState } from 'react';
import {
  Animated,
  FlatList,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

import { CategoryFilter } from '@/components/category-filter';
import { SheetHandle, useArrastoParaFechar } from '@/components/sheet-handle';
import { SearchField } from '@/features/recipes/components/search-field';
import { SwapIcon } from '@/features/swaps/swap-icon';
import { colors, fontFamily, layout, radius, spacing, typography } from '@/theme';

import { IngredientIcon } from './ingredient-icon';
import {
  CATEGORIAS_DE_INGREDIENTE,
  filtrarIngredientes,
  mesmoIngrediente,
  nomeParaExibir,
  type OpcaoDeIngrediente,
} from './ingredient-list';

const ICONE = 44;
const ALTURA_DO_FADE = 32;
const ALTURA_DA_LINHA = 60;
const comoOpcoes = (categorias: readonly string[]) =>
  categorias.map((categoria) => ({ valor: categoria, rotulo: categoria }));
const OPCOES_DO_CONVERSOR = comoOpcoes(CATEGORIAS_DE_INGREDIENTE);
/** Só as linhas à vista são montadas: cada uma desenha um ícone em SVG. */
const LINHAS_INICIAIS = 8;

type IngredientSheetProps = {
  visivel: boolean;
  ingredientes: readonly OpcaoDeIngrediente[];
  /** O ingrediente em uso, marcado na lista. */
  selecionado: string;
  onEscolher: (nome: string) => void;
  onFechar: () => void;
  /** As categorias do filtro, sem a "Todas". Sem elas, as do conversor. */
  categorias?: readonly string[];
  /** Uma dica que fica logo abaixo da lista, sempre à vista. */
  aviso?: string;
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
  categorias,
  aviso,
}: Omit<IngredientSheetProps, 'visivel'>) {
  const opcoesDeCategoria = useMemo(
    () => (categorias ? comoOpcoes(categorias) : OPCOES_DO_CONVERSOR),
    [categorias],
  );
  const insets = useSafeAreaInsets();
  // Com o teclado aberto, o Android soma a altura dele a `insets.bottom`.
  const [margemInferior] = useState(insets.bottom);
  const [tecladoAberto, setTecladoAberto] = useState(false);
  const [busca, setBusca] = useState('');
  const [categoria, setCategoria] = useState<string>();
  const achados = useMemo(
    () => filtrarIngredientes(ingredientes, busca, categoria),
    [ingredientes, busca, categoria],
  );

  useEffect(() => {
    const abriu = Keyboard.addListener('keyboardDidShow', () => setTecladoAberto(true));
    const fechou = Keyboard.addListener('keyboardDidHide', () => setTecladoAberto(false));
    return () => {
      abriu.remove();
      fechou.remove();
    };
  }, []);

  const { arrasto, fechar, gestos, aoPressionar, aoTocar } = useArrastoParaFechar(onFechar);
  const espacoDeBaixo = tecladoAberto ? spacing.lg : margemInferior + spacing.xxxl;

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
          onAccessibilityEscape={fechar}>
          <SheetHandle gestos={gestos} onPressIn={aoPressionar} onPress={aoTocar} />
          <View style={styles.cabecalho}>
            <Text role="heading" style={styles.titulo}>
              Escolher ingrediente
            </Text>
            <SearchField
              value={busca}
              placeholder="Buscar ingrediente"
              onChangeText={setBusca}
              naFolha
              style={styles.busca}
            />
          </View>
          <View style={styles.filtros}>
            <CategoryFilter
              opcoes={opcoesDeCategoria}
              selecionada={categoria}
              onSelecionar={setCategoria}
              fundo={colors.papel}
              accessibilityLabel="Filtrar ingredientes por categoria"
              rotuloDeTodas="Todos"
            />
          </View>
          <FlatList
            data={achados}
            keyExtractor={(item) => item.nome}
            style={styles.lista}
            contentContainerStyle={[
              styles.conteudo,
              { paddingBottom: aviso ? spacing.sm : espacoDeBaixo },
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
            renderItem={({ item: { nome, slug }, index }) => {
              const marcado = mesmoIngrediente(nome, selecionado);
              return (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={nomeParaExibir(nome)}
                  accessibilityState={{ selected: marcado }}
                  onPress={() => onEscolher(nome)}
                  style={({ pressed }) => [
                    styles.linha,
                    index === achados.length - 1 && styles.semDivisoria,
                    pressed && styles.pressionada,
                  ]}>
                  {slug ? (
                    <SwapIcon slug={slug} tamanho={ICONE} />
                  ) : (
                    <IngredientIcon nome={nome} tamanho={ICONE} redondo />
                  )}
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
          {aviso && (
            <View>
              <FadeDeCima />
              <Text style={[styles.aviso, { paddingBottom: espacoDeBaixo }]}>{aviso}</Text>
            </View>
          )}
        </Animated.View>
      </KeyboardAvoidingView>
    </>
  );
}

/** Desmancha o fim da lista no papel da folha, logo acima da dica, para a lista não cortar seca. */
function FadeDeCima() {
  return (
    <View style={styles.fade} pointerEvents="none" aria-hidden>
      <Svg width="100%" height="100%">
        <Defs>
          <LinearGradient id="fadeDaDica" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={colors.papel} stopOpacity={0} />
            {/* Opaco antes do fim: a última linha de pixels do degradê nunca fica meio transparente. */}
            <Stop offset="0.85" stopColor={colors.papel} stopOpacity={1} />
            <Stop offset="1" stopColor={colors.papel} stopOpacity={1} />
          </LinearGradient>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#fadeDaDica)" />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  fade: {
    position: 'absolute',
    top: -ALTURA_DO_FADE,
    left: 0,
    right: 0,
    // 2 px a mais, por cima da área da dica: sem isso arredondamentos deixam uma linha fina entre os dois.
    height: ALTURA_DO_FADE + 2,
  },
  fundo: {
    ...StyleSheet.absoluteFill,
    backgroundColor: `${colors.cacau}99`,
  },
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  // Altura fixa: não muda com a quantidade de ingredientes que o filtro ou a busca deixam na lista.
  folha: {
    height: '83%',
    width: '100%',
    maxWidth: layout.maxBarWidth,
    alignSelf: 'center',
    backgroundColor: colors.papel,
    borderTopLeftRadius: radius.sheet,
    borderTopRightRadius: radius.sheet,
  },
  folhaComTeclado: {
    height: '100%',
  },
  cabecalho: {
    gap: spacing.md,
    paddingHorizontal: layout.sheetPadding,
    paddingBottom: spacing.md,
  },
  filtros: {
    paddingHorizontal: layout.sheetPadding,
    paddingBottom: spacing.xs,
  },
  titulo: {
    ...typography.title,
    fontSize: 24,
    color: colors.chocolate,
  },
  // As cores do campo de valor: creme com borda sobre o papel.
  busca: {
    backgroundColor: colors.creme,
    borderWidth: 1,
    borderColor: colors.borda,
  },
  lista: {
    flex: 1,
  },
  conteudo: {
    paddingHorizontal: layout.sheetPadding,
  },
  linha: {
    minHeight: ALTURA_DA_LINHA,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.borda,
  },
  semDivisoria: {
    borderBottomWidth: 0,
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
  aviso: {
    ...typography.fieldHint,
    paddingHorizontal: layout.sheetPadding,
    paddingTop: spacing.xl,
    backgroundColor: colors.papel,
    color: colors.textoSuave,
  },
  vazio: {
    ...typography.message,
    paddingVertical: spacing.lg,
    textAlign: 'center',
    color: colors.textoSuave,
  },
});
