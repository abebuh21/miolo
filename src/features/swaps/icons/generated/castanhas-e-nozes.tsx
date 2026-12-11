import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgCastanhasENozes = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_castanhas-e-nozes)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#E3EBD3"
      />
      <Path
        d="M60 90.4C75.464 90.4 88 77.864 88 62.4C88 46.9361 75.464 34.4 60 34.4C44.536 34.4 32 46.9361 32 62.4C32 77.864 44.536 90.4 60 90.4Z"
        fill="#B88650"
      />
      <Path
        d="M60 36C54.1334 46.6667 56.5334 57.6 67.2 68.8C62.4 76.2667 60.2667 83.4667 60.8 90.4"
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#8A5A3C"
      />
      <Path
        d="M43.2 52C47.4666 54.6667 49.0666 58.6667 48 64"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#8A5A3C"
      />
      <Path
        d="M76.7999 52C73.0665 55.2 71.9999 59.7333 73.5999 65.6"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#8A5A3C"
      />
      <Path
        d="M41.6001 50.4C43.7334 45.6 46.6668 42.4 50.4001 40.8"
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#D3A872"
      />
    </G>
    <Defs>
      <ClipPath id="clip_troca_castanhas-e-nozes">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgCastanhasENozes;
