import { ESCONDIDO_DO_LEITOR } from '../hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgBoloFormigueiro = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_32_425)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#F7D6CE"
      />
      <Path
        d="M81.6 43.2H38.4C32.6562 43.2 28 47.8562 28 53.6V79.2C28 84.9437 32.6562 89.6 38.4 89.6H81.6C87.3438 89.6 92 84.9437 92 79.2V53.6C92 47.8562 87.3438 43.2 81.6 43.2Z"
        fill="#E8C48A"
      />
      <Path
        d="M26.4 51.2C26.4 39.2 36 33.6 60 33.6C84 33.6 93.6 39.2 93.6 51.2C93.6 56.8 90.4 59.2 87.2 59.2H32.8C28.8 59.2 26.4 56.8 26.4 51.2Z"
        fill="#4A2C1F"
      />
      <Path
        d="M39.2 68.8L42.4 67.6"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#8A5A3C"
      />
      <Path
        d="M52 74.4L54 77.2"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#6B3E2A"
      />
      <Path
        d="M64 67.2L67.2 68.4"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#8A5A3C"
      />
      <Path
        d="M76 76L78.8 74"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#6B3E2A"
      />
      <Path
        d="M44.8 82L47.6 83.2"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#8A5A3C"
      />
      <Path
        d="M68.8 83.2L71.2 80.8"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#6B3E2A"
      />
      <Path
        d="M82.4 67.2L84 70.4"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#8A5A3C"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_32_425">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgBoloFormigueiro;
