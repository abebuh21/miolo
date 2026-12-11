import { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Path } from 'react-native-svg';

const LARGURA = 390;
const ALTURA = 520;
const QUEDA = 28;

type Peca =
  | { tipo: 'retangulo'; x: number; y: number; giro: number; cor: string }
  | { tipo: 'circulo'; x: number; y: number; cor: string }
  | { tipo: 'triangulo'; d: string; cor: string };

const PECAS: readonly Peca[] = [
  { tipo: 'retangulo', x: 28, y: 70, giro: 20, cor: '#D96868' },
  { tipo: 'circulo', x: 75, y: 45, cor: '#F6D45A' },
  { tipo: 'retangulo', x: 118, y: 92, giro: -35, cor: '#91AE6E' },
  { tipo: 'triangulo', d: 'M50.7615 148.188L58.9465 155.313L47.2352 158.451L50.7615 148.188Z', cor: '#F6D45A' },
  { tipo: 'circulo', x: 27, y: 220, cor: '#C98B52' },
  { tipo: 'retangulo', x: 60, y: 262, giro: 30, cor: '#A94242' },
  { tipo: 'circulo', x: 113, y: 255, cor: '#689D4B' },
  { tipo: 'retangulo', x: 172, y: 36, giro: -25, cor: '#C98B52' },
  { tipo: 'triangulo', d: 'M246.894 29.2155L251.301 39.1315L239.361 37.0261L246.894 29.2155Z', cor: '#D96868' },
  { tipo: 'circulo', x: 305, y: 63, cor: '#91AE6E' },
  { tipo: 'retangulo', x: 340, y: 100, giro: -40, cor: '#F6D45A' },
  { tipo: 'circulo', x: 365, y: 165, cor: '#689D4B' },
  { tipo: 'triangulo', d: 'M336.578 212.606L345.353 218.99L333.959 223.136L336.578 212.606Z', cor: '#C98B52' },
  { tipo: 'retangulo', x: 352, y: 270, giro: 25, cor: '#D96868' },
  { tipo: 'circulo', x: 295, y: 255, cor: '#F6D45A' },
  { tipo: 'retangulo', x: 146, y: 280, giro: -30, cor: '#689D4B' },
  { tipo: 'triangulo', d: 'M256.761 283.812L260.288 294.074L248.576 290.936L256.761 283.812Z', cor: '#A94242' },
  { tipo: 'circulo', x: 205, y: 23, cor: '#A94242' },
  { tipo: 'retangulo', x: 12, y: 130, giro: 45, cor: '#689D4B' },
  { tipo: 'circulo', x: 377, y: 41, cor: '#C98B52' },
  { tipo: 'triangulo', d: 'M97.3623 195.5L107.791 198.498L98.5035 206.292L97.3623 195.5Z', cor: '#91AE6E' },
  { tipo: 'retangulo', x: 310, y: 140, giro: -15, cor: '#A94242' },
  { tipo: 'circulo', x: 43, y: 275, cor: '#91AE6E' },
  { tipo: 'retangulo', x: 332, y: 280, giro: 35, cor: '#91AE6E' },
];

const LARGURA_RETANGULO = 8;
const ALTURA_RETANGULO = 16;

/** Contorno do retângulo girado em torno do canto, sem usar `transform` no SVG. */
function retanguloGirado(x: number, y: number, graus: number): string {
  const radianos = (graus * Math.PI) / 180;
  const cos = Math.cos(radianos);
  const sen = Math.sin(radianos);
  const pontos = [
    [0, 0],
    [LARGURA_RETANGULO, 0],
    [LARGURA_RETANGULO, ALTURA_RETANGULO],
    [0, ALTURA_RETANGULO],
  ].map(([dx, dy]) => `${(x + dx * cos - dy * sen).toFixed(2)} ${(y + dx * sen + dy * cos).toFixed(2)}`);
  return `M${pontos.join('L')}Z`;
}

/** Confete da tela de receita pronta. Com "reduzir movimento", aparece parado. */
export function Confete() {
  const reduzir = useReducedMotion();
  const progresso = useSharedValue(reduzir ? 1 : 0);

  useEffect(() => {
    if (reduzir) return;
    progresso.value = withTiming(1, { duration: 900, easing: Easing.out(Easing.cubic) });
  }, [reduzir, progresso]);

  const estilo = useAnimatedStyle(() => ({
    opacity: progresso.value,
    transform: [{ translateY: (progresso.value - 1) * QUEDA }],
  }));

  return (
    <Animated.View style={[styles.camada, estilo]} pointerEvents="none" aria-hidden>
      <Svg width="100%" height="100%" viewBox={`0 0 ${LARGURA} ${ALTURA}`} preserveAspectRatio="xMidYMin slice">
        {PECAS.map((peca, i) => {
          if (peca.tipo === 'retangulo') {
            return (
              <Path
                key={i}
                d={retanguloGirado(peca.x, peca.y, peca.giro)}
                fill={peca.cor}
                strokeWidth={1}
                stroke={peca.cor}
                strokeLinejoin="round"
              />
            );
          }
          if (peca.tipo === 'circulo') {
            return <Circle key={i} cx={peca.x} cy={peca.y} r={5} fill={peca.cor} />;
          }
          return <Path key={i} d={peca.d} fill={peca.cor} />;
        })}
      </Svg>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  camada: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: ALTURA,
  },
});
