import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgRequeijao = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_requeijao)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#F3DFC1"
      />
      <Path
        d="M70.4 43.2H49.6C43.8562 43.2 39.2 47.8562 39.2 53.6V83.2C39.2 88.9437 43.8562 93.6 49.6 93.6H70.4C76.1437 93.6 80.7999 88.9437 80.7999 83.2V53.6C80.7999 47.8562 76.1437 43.2 70.4 43.2Z"
        fill="#E3EBD3"
      />
      <Path
        d="M71.1999 56.8H48.7999C45.2653 56.8 42.3999 59.6654 42.3999 63.2V84C42.3999 87.5347 45.2653 90.4 48.7999 90.4H71.1999C74.7345 90.4 77.5999 87.5347 77.5999 84V63.2C77.5999 59.6654 74.7345 56.8 71.1999 56.8Z"
        fill="#FFFBF3"
      />
      <Path
        d="M78.4001 34.4H41.6C38.9491 34.4 36.8 36.5491 36.8 39.2V40.8C36.8 43.451 38.9491 45.6 41.6 45.6H78.4001C81.051 45.6 83.2001 43.451 83.2001 40.8V39.2C83.2001 36.5491 81.051 34.4 78.4001 34.4Z"
        fill="#D96868"
      />
      <Path
        d="M46.3999 60V85.6"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="white"
      />
    </G>
    <Defs>
      <ClipPath id="clip_troca_requeijao">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgRequeijao;
