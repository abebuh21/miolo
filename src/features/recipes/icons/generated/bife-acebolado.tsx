import { ESCONDIDO_DO_LEITOR } from '../hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgBifeAcebolado = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_245_1771)">
      <Path
        d="M105.6 0H14.4C6.4 0 0 6.4 0 14.4V105.6C0 113.5 6.4 120 14.4 120H105.6C113.5 120 120 113.5 120 105.6V14.4C120 6.4 113.5 0 105.6 0Z"
        fill="#F7D6CE"
      />
      <Path
        d="M60 104C84.3 104 104 84.3 104 60C104 35.6 84.3 16 60 16C35.6 16 16 35.6 16 60C16 84.3 35.6 104 60 104Z"
        fill="#E9D9C0"
      />
      <Path
        d="M60 99C81.5 99 99 81.5 99 60C99 38.4 81.5 21 60 21C38.4 21 21 38.4 21 60C21 81.5 38.4 99 60 99Z"
        fill="#FFFBF3"
      />
      <Path
        d="M24 62C24 44 40 36 58 38C78 38 96 48 96 62C96 78 78 84 58 84C40 84 24 78 24 62Z"
        fill="#5A3220"
      />
      <Path
        d="M28 60C28 46 42 41 58 42C76 42 92 50 92 62C92 74 76 79 58 79C42 79 28 74 28 60Z"
        fill="#8A5A3A"
      />
      <Path
        d="M40 52L52 70M56 48L66 72M70 50L80 68"
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#6B3E26"
      />
      <Path
        d="M58.4 57.6C57.9 60.0 52.1 61.1 45.3 59.9C38.5 58.8 33.3 55.8 33.7 53.4C34.1 50.9 40.0 49.9 46.8 51.0C53.6 52.2 58.8 55.1 58.4 57.6Z"
        strokeWidth={5}
        stroke="#F0D7A8"
      />
      <Path
        d="M71 63C71 66.3 65.6 69 59 69C52.3 69 47 66.3 47 63C47 59.6 52.3 57 59 57C65.6 57 71 59.6 71 63Z"
        strokeWidth={4}
        stroke="#EBC889"
      />
      <Path
        d="M80 56C80 58.2 76.4 60 72 60C67.5 60 64 58.2 64 56C64 53.7 67.5 52 72 52C76.4 52 80 53.7 80 56Z"
        strokeWidth={3.6}
        stroke="#F0D7A8"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_245_1771">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgBifeAcebolado;
