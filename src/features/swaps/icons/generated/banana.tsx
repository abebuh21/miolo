import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgBanana = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_banana)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#E3EBD3"
      />
      <Path
        d="M39.2 32C29.6 60 47.2 92.8 86.4 81.6C92 79.2 92.8 73.6 88 71.2C60 76.8 51.2 56 52.8 34.4L39.2 32Z"
        fill="#F6D45A"
        strokeWidth={4.8}
        strokeLinejoin="round"
        stroke="#F6D45A"
      />
      <Path
        d="M44 40C43.2 60 56 80 78.4 78.4"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#E4B93F"
      />
      <Path
        d="M46 33C48.2091 33 50 31.2091 50 29C50 26.7909 48.2091 25 46 25C43.7909 25 42 26.7909 42 29C42 31.2091 43.7909 33 46 33Z"
        fill="#8A5A3C"
      />
    </G>
    <Defs>
      <ClipPath id="clip_troca_banana">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgBanana;
