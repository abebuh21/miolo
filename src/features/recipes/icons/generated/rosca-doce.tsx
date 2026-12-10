import { ESCONDIDO_DO_LEITOR } from '../hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgRoscaDoce = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_32_325)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#E3EBD3"
      />
      <Path
        d="M81.6 62.4C81.6 74.3294 71.9294 84 60 84C48.0707 84 38.4 74.3294 38.4 62.4C38.4 50.4707 48.0707 40.8 60 40.8C71.9294 40.8 81.6 50.4707 81.6 62.4Z"
        strokeWidth={24.8}
        stroke="#D9A45B"
      />
      <Path
        d="M81.6 60C81.6 71.9294 71.9294 81.6 60 81.6C48.0707 81.6 38.4 71.9294 38.4 60C38.4 48.0707 48.0707 38.4 60 38.4C71.9294 38.4 81.6 48.0707 81.6 60Z"
        strokeWidth={16}
        stroke="#F7D6CE"
      />
      <Path
        d="M34.4 60L36.8 57.6"
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#A94242"
      />
      <Path
        d="M46.4 44.8L49.6 45.6"
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#91AE6E"
      />
      <Path
        d="M64 36.8L64.8 40.4"
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#F6D45A"
      />
      <Path
        d="M78.4 44L75.2 46.4"
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#689D4B"
      />
      <Path
        d="M84.8 60.8L84 64.4"
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#A94242"
      />
      <Path
        d="M73.6 78.4L70.4 76.8"
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#91AE6E"
      />
      <Path
        d="M56 82.4L58.4 81.2"
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#F6D45A"
      />
      <Path
        d="M41.6 73.6L43.6 70.8"
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#689D4B"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_32_325">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgRoscaDoce;
