import Svg, { Circle, Path } from 'react-native-svg';

export const MASCOTE_LARGURA = 250;
export const MASCOTE_ALTURA = 219;

/** Os contornos do corpo, para outras expressões do pãozinho reaproveitarem o desenho. */
export const CORPO_BORDA =
  'M59.375 201.688C42.1875 201.688 35.9375 192.312 35.9375 178.25V132.938C9.375 126.688 3.125 90.75 21.875 73.5625C20.3125 37.625 65.625 15.75 106.25 28.25C118.75 32.4167 131.25 32.4167 143.75 28.25C184.375 15.75 229.688 37.625 228.125 73.5625C246.875 90.75 240.625 126.688 214.062 132.938V178.25C214.062 192.312 207.812 201.688 190.625 201.688H59.375Z';
export const CORPO_MIOLO =
  'M65.9373 193.25C50.4685 193.25 44.8435 184.812 44.8435 172.156V131.375C20.9373 125.75 15.3123 93.4063 32.1873 77.9375C30.781 45.5938 71.5623 25.9063 108.125 37.1563C119.375 40.9063 130.625 40.9063 141.875 37.1563C178.437 25.9063 219.219 45.5938 217.812 77.9375C234.687 93.4063 229.062 125.75 205.156 131.375V172.156C205.156 184.812 199.531 193.25 184.062 193.25H65.9373Z';

const props = {
  width: MASCOTE_LARGURA,
  height: MASCOTE_ALTURA,
  viewBox: `0 0 ${MASCOTE_LARGURA} ${MASCOTE_ALTURA}`,
  'aria-hidden': true,
} as const;

/** Corpo, olho esquerdo, boca e bochechas. O olho direito fica em camadas à parte, para a piscadinha. */
export function MascoteBase() {
  return (
    <Svg {...props}>
      <Path
        d={CORPO_BORDA}
        fill="#C98B52"
        stroke="#C98B52"
        strokeWidth={17.1875}
        strokeLinejoin="round"
      />
      <Path
        d={CORPO_MIOLO}
        fill="#F3DFC1"
      />
      <Circle cx={101.5625} cy={111.0625} r={6.25} fill="#4A2C1F" />
      <Path
        d="M109.375 128.25C119.792 137.625 130.208 137.625 140.625 128.25"
        stroke="#4A2C1F"
        strokeWidth={6.25}
        strokeLinecap="round"
        fill="none"
      />
      <Path
        d="M84.375 132.938C89.5527 132.938 93.75 130.139 93.75 126.688C93.75 123.236 89.5527 120.438 84.375 120.438C79.1973 120.438 75 123.236 75 126.688C75 130.139 79.1973 132.938 84.375 132.938Z"
        fill="#F7D6CE"
      />
      <Path
        d="M165.625 132.938C170.803 132.938 175 130.139 175 126.688C175 123.236 170.803 120.438 165.625 120.438C160.447 120.438 156.25 123.236 156.25 126.688C156.25 130.139 160.447 132.938 165.625 132.938Z"
        fill="#F7D6CE"
      />
    </Svg>
  );
}

export function OlhoDireitoAberto() {
  return (
    <Svg {...props}>
      <Circle cx={148.4375} cy={111.0625} r={6.25} fill="#4A2C1F" />
    </Svg>
  );
}

export function OlhoDireitoPiscando() {
  return (
    <Svg {...props}>
      <Path
        d="M140.625 114.188C145.833 106.896 151.042 106.896 156.25 114.188"
        stroke="#4A2C1F"
        strokeWidth={6.25}
        strokeLinecap="round"
        fill="none"
      />
    </Svg>
  );
}
