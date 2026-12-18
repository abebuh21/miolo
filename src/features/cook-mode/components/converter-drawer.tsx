import { type ComponentRef, useEffect, useRef, useState } from 'react';
import {
  Animated,
  KeyboardAvoidingView,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
  type GestureResponderEvent,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { focarNoAcessivel } from '@/components/accessibility-focus';
import { ChipCarousel } from '@/components/chip-carousel';
import { ApproxNote } from '@/features/converter/approx-note';
import { ESPACO_ENTRE_CHIPS } from '@/features/converter/layout';
import { OptionChip } from '@/features/converter/option-chip';
import { QuantityCard } from '@/features/converter/quantity-card';
import { ResultCard } from '@/features/converter/result-card';
import { useConversor } from '@/features/converter/use-converter';
import { colors, fontFamily, layout, radius, spacing, typography } from '@/theme';

import type { IngredienteDaGaveta } from '../drawer-ingredients';
import { SeloDoTimer } from './timer-seal';

const SEM_INGREDIENTES =
  'Nenhum ingrediente desta receita tem medida conhecida. Use a aba Calculadora.';

/** Quanto a barrinha precisa descer, em px, para a gaveta fechar ao soltar. */
export const ARRASTO_PARA_FECHAR = 80;

export const deveFecharAoArrastar = (deslocamento: number) => deslocamento >= ARRASTO_PARA_FECHAR;

type ConverterDrawerProps = {
  visivel: boolean;
  /** Os ingredientes da receita que o conversor sabe converter, já na escala do preparo. */
  ingredientes: readonly IngredienteDaGaveta[];
  onFechar: () => void;
};

/**
 * A gaveta do conversor, no Mão na massa. Cada abertura começa do zero: nada é lembrado nem gravado.
 * Abrir e fechar não toca no preparo nem no timer.
 */
export function ConverterDrawer({ visivel, ingredientes, onFechar }: ConverterDrawerProps) {
  const insets = useSafeAreaInsets();

  return (
    <Modal
      visible={visivel}
      transparent
      animationType="slide"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={onFechar}>
      <KeyboardAvoidingView behavior="padding" style={styles.overlay}>
        <Pressable
          style={styles.fundo}
          onPress={onFechar}
          aria-hidden
          focusable={false}
          tabIndex={-1}
          importantForAccessibility="no"
        />
        {visivel && (
          <Folha ingredientes={ingredientes} onFechar={onFechar} baixo={insets.bottom} />
        )}
      </KeyboardAvoidingView>
    </Modal>
  );
}

function Folha({
  ingredientes,
  onFechar,
  baixo,
}: {
  ingredientes: readonly IngredienteDaGaveta[];
  onFechar: () => void;
  baixo: number;
}) {
  const titulo = useRef<ComponentRef<typeof Text>>(null);
  const { height: alturaDaTela } = useWindowDimensions();
  const [arrasto] = useState(() => new Animated.Value(0));
  const inicioDoToque = useRef<number | null>(null);
  const fechando = useRef(false);

  // Ao abrir, o foco do leitor de tela vai para o título.
  useEffect(() => {
    const espera = setTimeout(() => focarNoAcessivel(titulo.current), 300);
    return () => clearTimeout(espera);
  }, []);

  const fechar = () => {
    if (fechando.current) return;
    fechando.current = true;
    Animated.timing(arrasto, { toValue: alturaDaTela, duration: 160, useNativeDriver: true }).start(
      () => onFechar(),
    );
  };

  const deslocamento = (evento: GestureResponderEvent) =>
    inicioDoToque.current === null ? 0 : evento.nativeEvent.pageY - inicioDoToque.current;

  const aoComecar = (evento: GestureResponderEvent) => {
    inicioDoToque.current = evento.nativeEvent.pageY;
  };
  const aoArrastar = (evento: GestureResponderEvent) => {
    arrasto.setValue(Math.max(deslocamento(evento), 0));
  };
  const aoSoltar = (evento: GestureResponderEvent) => {
    const dy = deslocamento(evento);
    inicioDoToque.current = null;
    if (deveFecharAoArrastar(dy)) fechar();
    else Animated.spring(arrasto, { toValue: 0, useNativeDriver: true }).start();
  };

  return (
    <Animated.View
      style={[styles.folha, { transform: [{ translateY: arrasto }] }]}
      role="dialog"
      aria-label="Conversor de medidas"
      accessibilityViewIsModal
      onAccessibilityEscape={fechar}>
      {/* A barrinha fecha a gaveta ao ser arrastada para baixo. Para quem não arrasta, tocar nela também fecha. */}
      <View
        style={styles.zonaDaAlca}
        onTouchStart={aoComecar}
        onTouchMove={aoArrastar}
        onTouchEnd={aoSoltar}
        onTouchCancel={aoSoltar}>
        <Pressable
          role="button"
          accessibilityLabel="Fechar o conversor"
          accessibilityHint="Também dá para arrastar a barra para baixo"
          onPress={fechar}
          style={styles.alcaToque}>
          <View style={styles.alca} />
        </Pressable>
      </View>
      <ScrollView
        contentContainerStyle={[styles.conteudo, { paddingBottom: baixo + spacing.xxxl + spacing.lg }]}
        keyboardShouldPersistTaps="handled"
        bounces={false}>
        <View style={styles.cabecalho}>
          <Text ref={titulo} role="heading" style={styles.titulo}>
            Conversor
          </Text>
          <SeloDoTimer />
        </View>

        {ingredientes.length > 0 ? (
          <ComIngredientes ingredientes={ingredientes} />
        ) : (
          <Text style={styles.vazio}>{SEM_INGREDIENTES}</Text>
        )}
      </ScrollView>
    </Animated.View>
  );
}

function ComIngredientes({ ingredientes }: { ingredientes: readonly IngredienteDaGaveta[] }) {
  const primeiro = ingredientes[0];
  const conversor = useConversor({
    ingredienteInicial: primeiro.nome,
    valorInicial: primeiro.valor,
    unidadeInicial: primeiro.unidade,
  });
  const [selecionado, setSelecionado] = useState(primeiro.id);

  const escolher = (ingrediente: IngredienteDaGaveta) => {
    setSelecionado(ingrediente.id);
    conversor.setIngrediente(ingrediente.nome);
    conversor.setTexto(ingrediente.valor);
    conversor.setUnidade(ingrediente.unidade);
  };

  return (
    <>
      <Text style={styles.secao}>DA RECEITA</Text>
      <View style={styles.faixa}>
        <ChipCarousel
          role="radiogroup"
          accessibilityLabel="Ingrediente da receita"
          fundo={colors.papel}
          espaco={ESPACO_ENTRE_CHIPS}>
          {ingredientes.map((ingrediente) => (
            <OptionChip
              key={ingrediente.id}
              rotulo={ingrediente.nome}
              falado={ingrediente.nome}
              marcada={ingrediente.id === selecionado}
              tom="coral"
              onPress={() => escolher(ingrediente)}
            />
          ))}
        </ChipCarousel>
      </View>
      <QuantityCard
        plano
        tomDosChips="coral"
        texto={conversor.texto}
        onChangeText={conversor.setTexto}
        unidade={conversor.unidade}
        onSelecionarUnidade={conversor.setUnidade}
        erro={conversor.vista.erro}
      />
      <ResultCard plano vista={conversor.vista} />
      <ApproxNote />
    </>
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
  // Colada ao rodapé, com a margem lateral de 39 px das folhas do protótipo (a #55 padroniza as outras).
  folha: {
    maxHeight: '92%',
    backgroundColor: colors.papel,
    borderTopLeftRadius: radius.sheet,
    borderTopRightRadius: radius.sheet,
  },
  conteudo: {
    width: '100%',
    maxWidth: layout.maxContentWidth + layout.sheetPadding * 2,
    alignSelf: 'center',
    gap: spacing.lg,
    paddingHorizontal: layout.sheetPadding,
  },
  // 44 px de área para pegar a barrinha, com a barra a 12 px do topo, como no protótipo.
  zonaDaAlca: {
    height: layout.touchTarget,
  },
  alcaToque: {
    flex: 1,
    alignItems: 'center',
    paddingTop: spacing.md,
  },
  alca: {
    width: 44,
    height: 5,
    backgroundColor: colors.borda,
    borderRadius: 3,
  },
  cabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  titulo: {
    flex: 1,
    fontFamily: fontFamily.title,
    fontSize: 26,
    lineHeight: 34,
    color: colors.morangoDoce,
  },
  // Mais perto do título "Conversor" do que dos chips.
  secao: {
    marginTop: -spacing.sm,
    fontFamily: fontFamily.bodyExtraBold,
    fontSize: 12,
    lineHeight: 16,
    color: colors.textoSuave,
  },
  faixa: {
    height: layout.touchTarget,
  },
  vazio: {
    ...typography.message,
    color: colors.textoSuave,
  },
});
