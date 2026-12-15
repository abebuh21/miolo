import { useEffect, useRef } from 'react';
import { AccessibilityInfo, StyleSheet, View } from 'react-native';
import { usePanGesture } from 'react-native-gesture-handler';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';

import { spacing } from '@/theme';

import { indiceDeDestino, type PassoForm } from '../../form-state';
import { LIMITE_PASSOS } from '../../limites';
import { ListError } from './field';
import { AddButton, SectionHeading } from './list-parts';
import { StepCard } from './step-card';

const GAP = spacing.md;
/** A que distância da borda o arrasto começa a rolar a tela. */
const EDGE = 80;
const SCROLL_STEP = 12;
const FRAME_MS = 16;

export type Rolagem = {
  posicao: () => number;
  rolarPor: (distancia: number) => void;
  /** Faixa vertical da tela ocupada pela rolagem. */
  area: () => { topo: number; base: number };
  travar: (travada: boolean) => void;
};

type StepsSectionProps = {
  passos: PassoForm[];
  rolagem: Rolagem;
  onMudar: (chave: string, mudanca: Partial<PassoForm>) => void;
  onRemover: (chave: string) => void;
  onMover: (de: number, para: number) => void;
  onAdicionar: () => void;
};

type Arrasto = {
  de: number;
  translacao: number;
  dedoY: number;
  rolagemInicial: number;
  relogio: ReturnType<typeof setInterval>;
};

export function StepsSection({
  passos,
  rolagem,
  onMudar,
  onRemover,
  onMover,
  onAdicionar,
}: StepsSectionProps) {
  const origem = useSharedValue(-1);
  const destino = useSharedValue(-1);
  const deslocamento = useSharedValue(0);
  const alturaArrastada = useSharedValue(0);
  const alturas = useRef(new Map<string, number>());
  const arrasto = useRef<Arrasto | null>(null);

  useEffect(() => () => clearInterval(arrasto.current?.relogio), []);

  const atualizar = () => {
    const atual = arrasto.current;
    if (!atual) return;
    const distancia = atual.translacao + rolagem.posicao() - atual.rolagemInicial;
    const medidas = passos.map((p) => alturas.current.get(p.chave) ?? 0);
    deslocamento.set(distancia);
    destino.set(indiceDeDestino(medidas, atual.de, distancia, GAP));
  };

  const comecar = (de: number, dedoY: number) => {
    rolagem.travar(true);
    alturaArrastada.set(alturas.current.get(passos[de].chave) ?? 0);
    deslocamento.set(0);
    destino.set(de);
    origem.set(de);
    arrasto.current = {
      de,
      translacao: 0,
      dedoY,
      rolagemInicial: rolagem.posicao(),
      // Com o dedo parado perto da borda não chegam eventos, mas a tela continua rolando.
      relogio: setInterval(() => {
        const atual = arrasto.current;
        if (!atual) return;
        const { topo, base } = rolagem.area();
        // Só rola para o lado em que o dedo está indo: quem pega a alça perto da borda e
        // arrasta para longe dela não quer que a tela se mexa.
        if (atual.translacao < 0 && atual.dedoY < topo + EDGE) rolagem.rolarPor(-SCROLL_STEP);
        else if (atual.translacao > 0 && atual.dedoY > base - EDGE) rolagem.rolarPor(SCROLL_STEP);
        else return;
        atualizar();
      }, FRAME_MS),
    };
  };

  const mover = (translacao: number, dedoY: number) => {
    if (!arrasto.current) return;
    arrasto.current.translacao = translacao;
    arrasto.current.dedoY = dedoY;
    atualizar();
  };

  const terminar = (cancelado: boolean) => {
    const atual = arrasto.current;
    if (!atual) return;
    clearInterval(atual.relogio);
    arrasto.current = null;
    const para = destino.get();
    origem.set(-1);
    deslocamento.set(0);
    rolagem.travar(false);
    if (!cancelado && para !== atual.de) onMover(atual.de, para);
  };

  const moverUm = (de: number, direcao: -1 | 1) => {
    const para = de + direcao;
    if (para < 0 || para >= passos.length) return;
    onMover(de, para);
    AccessibilityInfo.announceForAccessibility(`Passo movido para a posição ${para + 1}`);
  };

  return (
    <View style={styles.section}>
      <SectionHeading titulo="Passo a passo" legenda="Mínimo de 1 passo" />
      <ListError campo="passos" />
      {passos.map((passo, i) => (
        <DraggableStep
          key={passo.chave}
          indice={i}
          origem={origem}
          destino={destino}
          deslocamento={deslocamento}
          alturaArrastada={alturaArrastada}
          onAltura={(altura) => alturas.current.set(passo.chave, altura)}
          ativo={passos.length > 1}
          onComecar={(dedoY) => comecar(i, dedoY)}
          onArrastar={mover}
          onTerminar={terminar}
          cartao={{
            passo,
            numero: i + 1,
            total: passos.length,
            onMudar: (mudanca) => onMudar(passo.chave, mudanca),
            onRemover: () => onRemover(passo.chave),
            onMover: (direcao) => moverUm(i, direcao),
          }}
        />
      ))}
      <AddButton
        rotulo="Adicionar passo"
        motivo={passos.length >= LIMITE_PASSOS ? `Máximo de ${LIMITE_PASSOS} passos` : undefined}
        onPress={onAdicionar}
      />
    </View>
  );
}

type DraggableStepProps = {
  indice: number;
  origem: SharedValue<number>;
  destino: SharedValue<number>;
  deslocamento: SharedValue<number>;
  alturaArrastada: SharedValue<number>;
  ativo: boolean;
  onAltura: (altura: number) => void;
  onComecar: (dedoY: number) => void;
  onArrastar: (translacao: number, dedoY: number) => void;
  onTerminar: (cancelado: boolean) => void;
  cartao: Omit<React.ComponentProps<typeof StepCard>, 'arrasto'>;
};

function DraggableStep({
  indice,
  origem,
  destino,
  deslocamento,
  alturaArrastada,
  ativo,
  onAltura,
  onComecar,
  onArrastar,
  onTerminar,
  cartao,
}: DraggableStepProps) {
  const pan = usePanGesture({
    enabled: ativo,
    minDistance: 4,
    runOnJS: true,
    onActivate: (e) => onComecar(e.absoluteY),
    onUpdate: (e) => onArrastar(e.translationY, e.absoluteY),
    onFinalize: (e) => onTerminar(e.canceled),
  });

  const estilo = useAnimatedStyle(() => {
    const de = origem.get();
    if (de === -1) return { zIndex: 0, transform: [{ translateY: 0 }] };
    if (de === indice) return { zIndex: 1, transform: [{ translateY: deslocamento.get() }] };

    // Os cartões no caminho abrem espaço para o que está sendo arrastado.
    const para = destino.get();
    const espaco = alturaArrastada.get() + GAP;
    let y = 0;
    if (indice > de && indice <= para) y = -espaco;
    else if (indice < de && indice >= para) y = espaco;
    return { zIndex: 0, transform: [{ translateY: withTiming(y, { duration: 150 }) }] };
  });

  return (
    <Animated.View style={estilo} onLayout={(e) => onAltura(e.nativeEvent.layout.height)}>
      <StepCard {...cartao} arrasto={pan} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: GAP,
  },
});
