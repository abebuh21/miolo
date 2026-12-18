import { useState } from 'react';
import { StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';

import {
  CORPO_BORDA,
  CORPO_MIOLO,
  MASCOTE_ALTURA,
  MASCOTE_LARGURA,
} from '@/features/splash/art/mascote';
import { colors } from '@/theme';

/** Medidas do quadro desta capa. Tudo é desenhado nele e depois ajustado à largura da tela. */
export const CAPA_LARGURA = 390;
export const CAPA_ALTURA = 250;

const ESCALA_DO_MASCOTE = 0.62;
/** Centro do mascote no quadro: no meio, olhando para baixo. */
const CENTRO_DO_MASCOTE = { x: 195, y: 168 };

/** O pãozinho com cara de dúvida: olhos de bolinha, sem brilho, e a boca torta para baixo. */
function PaoConfuso() {
  const tinta = { stroke: '#4A2C1F', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' } as const;
  return (
    <Svg
      width={MASCOTE_LARGURA}
      height={MASCOTE_ALTURA}
      viewBox={`0 0 ${MASCOTE_LARGURA} ${MASCOTE_ALTURA}`}>
      <Path
        d={CORPO_BORDA}
        fill={colors.caramelo}
        stroke={colors.caramelo}
        strokeWidth={17.1875}
        strokeLinejoin="round"
      />
      <Path d={CORPO_MIOLO} fill={colors.miolo} />
      {/* Olhos de bolinha, sem sobrancelha, e a boca de quem está com dúvida */}
      <Circle cx={104} cy={121} r={7.5} fill="#4A2C1F" />
      <Circle cx={151} cy={121} r={7.5} fill="#4A2C1F" />
      <Circle cx={84} cy={132} r={9.5} fill={colors.morangoClaro} />
      <Circle cx={166} cy={132} r={9.5} fill={colors.morangoClaro} />
      <Path d="M112 149Q122 138 134 142Q142 144 146 151" strokeWidth={5} {...tinta} />
    </Svg>
  );
}

/**
 * A capa de "Recuperar senha": fundo de crosta em vez do verde do cadastro, o pãozinho à direita,
 * com cara de dúvida, e utensílios esmaecidos ao fundo, como nas outras capas.
 */
export function CapaDaRecuperacao() {
  const [escala, setEscala] = useState(1);
  const aoMedir = (evento: LayoutChangeEvent) =>
    setEscala(evento.nativeEvent.layout.width / CAPA_LARGURA);

  return (
    <View style={styles.raiz} onLayout={aoMedir} aria-hidden>
      <View
        style={[
          styles.quadro,
          { transform: [{ scale: escala }] },
        ]}>
        <Svg width={CAPA_LARGURA} height={CAPA_ALTURA} style={StyleSheet.absoluteFill}>
          <Rect width={CAPA_LARGURA} height={CAPA_ALTURA} fill={colors.crosta} />
          <G opacity={0.3}>
            {/* Rolo de massa, saindo de trás do pãozinho, por cima */}
            <G rotation={-70} origin="250, 114">
              <Rect x={208} y={107} width={84} height={14} rx={5} fill={colors.miolo} />
              <Rect x={220} y={100} width={60} height={28} rx={12} fill={colors.miolo} />
            </G>

            {/* Batedor de claras */}
            <G rotation={-10} origin="156, 150" translateX={-116} translateY={-16}>
              <Rect x={150} y={156} width={12} height={52} rx={6} fill={colors.miolo} />
              <Path
                d="M156 162C130 150 134 100 156 94C178 100 182 150 156 162ZM156 162C146 146 148 112 156 94C164 112 166 146 156 162ZM156 162V94"
                stroke={colors.miolo}
                strokeWidth={3.5}
                strokeLinejoin="round"
                fill="none"
              />
            </G>

            {/* Espiga de trigo */}
            <G translateX={322} translateY={-112}>
            <G rotation={12} origin="28, 190">
              <Path d="M28 238V140" stroke={colors.miolo} strokeWidth={3.5} strokeLinecap="round" />
              {[150, 166, 182, 198].map((y) => (
                <G key={y}>
                  <Ellipse cx={19} cy={y} rx={6} ry={11} fill={colors.miolo} rotation={-28} origin={`19, ${y}`} />
                  <Ellipse cx={37} cy={y} rx={6} ry={11} fill={colors.miolo} rotation={28} origin={`37, ${y}`} />
                </G>
              ))}
              <Ellipse cx={28} cy={134} rx={6} ry={11} fill={colors.miolo} />
            </G>
            </G>

            {/* Colher de pau */}
            <G translateX={-22} rotation={-16} origin="376, 190">
              <Rect x={372} y={178} width={8} height={62} rx={4} fill={colors.miolo} />
              <Ellipse cx={376} cy={170} rx={13} ry={18} fill={colors.miolo} />
            </G>
          </G>

          {/* Biscoito */}
          <Circle cx={322} cy={222} r={20} fill={colors.chocolate} opacity={0.22} />

          {/* Ovo e folha em marrom escuro, nos vazios */}
          <Ellipse cx={90} cy={222} rx={13} ry={17} fill={colors.chocolate} opacity={0.22} rotation={24} origin="90, 222" />
          <Ellipse cx={26} cy={214} rx={8} ry={15} fill={colors.chocolate} opacity={0.22} rotation={-32} origin="26, 214" />
          <Circle cx={24} cy={100} r={5} fill={colors.chocolate} opacity={0.22} />

          {/* Brilhos */}
          <Path d="M312 116l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill={colors.miolo} opacity={0.4} />
          <Path d="M96 104l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill={colors.miolo} opacity={0.4} />
        </Svg>

        {/* O pãozinho, menor e inclinado, com o olho direito piscando */}
        <View
          style={[
            styles.mascote,
            {
              left: CENTRO_DO_MASCOTE.x - MASCOTE_LARGURA / 2,
              top: CENTRO_DO_MASCOTE.y - MASCOTE_ALTURA / 2,
              transform: [{ scale: ESCALA_DO_MASCOTE }],
            },
          ]}>
          <PaoConfuso />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  raiz: {
    width: '100%',
    aspectRatio: CAPA_LARGURA / CAPA_ALTURA,
    overflow: 'hidden',
  },
  quadro: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: CAPA_LARGURA,
    height: CAPA_ALTURA,
    transformOrigin: 'top left',
  },
  mascote: {
    position: 'absolute',
    width: MASCOTE_LARGURA,
    height: MASCOTE_ALTURA,
  },
});
