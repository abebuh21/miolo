import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgMaca = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_maca)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#F3DFC1"
      />
      <Path
        d="M60 40C48 32 28 42 31.2 66C33.6 86 48 96 60 91.2C72 96 86.4 86 88.8 66C92 42 72 32 60 40Z"
        fill="#D96868"
      />
      <Path
        d="M60 40L60.8 26.4"
        strokeWidth={3.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#8A5A3C"
      />
      <Path
        d="M62.4 34.4C68 24 78.4 24.8 82.4 28.8C76.8 36.8 68 38.4 62.4 34.4Z"
        fill="#91AE6E"
      />
      <Path
        d="M40 52C37.8666 57.3333 37.6 62.6667 39.2 68"
        strokeWidth={3.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#F7B5B5"
      />
    </G>
    <Defs>
      <ClipPath id="clip_troca_maca">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgMaca;
