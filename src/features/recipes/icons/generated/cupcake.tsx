import { ESCONDIDO_DO_LEITOR } from '../hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgCupcake = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_32_439)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#E3EBD3"
      />
      <Path d="M33.6 64H86.4L79.2 92.8H40.8L33.6 64Z" fill="#D96868" />
      <Path
        d="M46.4 66.4L48.8 91.2"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#A94242"
      />
      <Path
        d="M60 66.4V91.2"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#A94242"
      />
      <Path
        d="M73.6 66.4L71.2 91.2"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#A94242"
      />
      <Path
        d="M31.2 65.6C31.2 56 43.2 55.2 45.6 49.6C44 40 56.7999 38.4 60 30.4C63.1999 38.4 75.9999 40 74.3999 49.6C76.7999 55.2 88.7999 56 88.7999 65.6H31.2Z"
        fill="#F7D6CE"
      />
      <Path
        d="M60 34C62.43 34 64.4 32.03 64.4 29.6C64.4 27.1699 62.43 25.2 60 25.2C57.5699 25.2 55.6 27.1699 55.6 29.6C55.6 32.03 57.5699 34 60 34Z"
        fill="#A94242"
      />
      <Path
        d="M60 24.8L64 18.4"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#689D4B"
      />
      <Path
        d="M47.2 59.2L50.4 58"
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#91AE6E"
      />
      <Path
        d="M70.4 56.8L73.6 58"
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#F6D45A"
      />
      <Path
        d="M57.6 47.2L60.4 48"
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#D96868"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_32_439">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgCupcake;
