import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgCreamCheese = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_cream-cheese)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#E3EBD3"
      />
      <Path
        d="M30.3999 60H82.3999V85.6H30.3999V60Z"
        fill="#FFFBF3"
        strokeWidth={4}
        strokeLinejoin="round"
        stroke="#FFFBF3"
      />
      <Path
        d="M30.3999 60L44.7999 45.6H96.7999L82.3999 60H30.3999Z"
        fill="white"
        strokeWidth={4}
        strokeLinejoin="round"
        stroke="white"
      />
      <Path
        d="M82.3999 60L96.7999 45.6V71.2L82.3999 85.6V60Z"
        fill="#E3DCCB"
        strokeWidth={4}
        strokeLinejoin="round"
        stroke="#E3DCCB"
      />
    </G>
    <Defs>
      <ClipPath id="clip_troca_cream-cheese">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgCreamCheese;
