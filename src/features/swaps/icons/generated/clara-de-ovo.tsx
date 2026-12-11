import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgClaraDeOvo = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_clara-de-ovo)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#E3EBD3"
      />
      <Path
        d="M34.0001 69.2C29.2001 47.2 49.2001 36 62.0001 43.2C76.0001 34.4 97.2001 46.4 92.4001 68.4C97.2001 86.4 78.8001 94.4 62.0001 90.4C45.2001 97.2 29.2001 87.2 34.0001 69.2Z"
        fill="#EADFCB"
      />
      <Path
        d="M32.0001 66C27.2001 44 47.2001 32.8 60.0001 40C74.0001 31.2 95.2001 43.2 90.4001 65.2C95.2001 83.2 76.8001 91.2 60.0001 87.2C43.2001 94 27.2001 84 32.0001 66Z"
        fill="#FFFBF3"
      />
      <Path
        d="M41.6001 55.2L47.2001 48.8"
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="white"
      />
    </G>
    <Defs>
      <ClipPath id="clip_troca_clara-de-ovo">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgClaraDeOvo;
