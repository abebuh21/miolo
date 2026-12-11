import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgLeitelho = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_leitelho)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#E3EBD3"
      />
      <Path
        d="M36.8 43.2H75.2001L83.2001 60V88.8C83.2001 93.6 80.8 96 76 96H44C39.2 96 36.8 93.6 36.8 88.8V60V43.2Z"
        fill="#FFFBF3"
      />
      <Path
        d="M82.4001 56.8C93.6001 56.2667 98.6668 61.6 97.6001 72.8C96.5334 81.8667 91.2001 85.8667 81.6001 84.8"
        strokeWidth={5.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#FFFBF3"
      />
      <Path
        d="M59.9999 85.6C65.3018 85.6 69.5999 81.302 69.5999 76C69.5999 70.6981 65.3018 66.4 59.9999 66.4C54.698 66.4 50.3999 70.6981 50.3999 76C50.3999 81.302 54.698 85.6 59.9999 85.6Z"
        fill="#F6D45A"
      />
      <Path
        d="M53.6001 76H66.4001"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#E4B93F"
      />
    </G>
    <Defs>
      <ClipPath id="clip_troca_leitelho">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgLeitelho;
