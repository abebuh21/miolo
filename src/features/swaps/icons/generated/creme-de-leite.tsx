import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgCremeDeLeite = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_creme-de-leite)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#F3DFC1"
      />
      <Path
        d="M40 40L60 27.2L80 40V91.2C80 93.8666 78.6667 95.2 76 95.2H44C41.3333 95.2 40 93.8666 40 91.2V40Z"
        fill="#FFFBF3"
      />
      <Path d="M40 40L60 27.2L80 40H40Z" fill="#F7D6CE" />
      <Path
        d="M60 81.6C66.1856 81.6 71.2 76.5855 71.2 70.4C71.2 64.2144 66.1856 59.2 60 59.2C53.8145 59.2 48.8 64.2144 48.8 70.4C48.8 76.5855 53.8145 81.6 60 81.6Z"
        fill="#D96868"
      />
      <Path
        d="M60 64C63.7333 68.2667 63.7333 72.2667 60 76C56.2666 72.2667 56.2666 68.2667 60 64Z"
        fill="#FFFBF3"
      />
    </G>
    <Defs>
      <ClipPath id="clip_troca_creme-de-leite">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgCremeDeLeite;
