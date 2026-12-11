import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgLeiteCondensado = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_leite-condensado)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#F7D6CE"
      />
      <Path
        d="M76.8 36.8H43.2C39.6654 36.8 36.8 39.6654 36.8 43.2V86.4001C36.8 89.9347 39.6654 92.8 43.2 92.8H76.8C80.3347 92.8 83.2001 89.9347 83.2001 86.4001V43.2C83.2001 39.6654 80.3347 36.8 76.8 36.8Z"
        fill="#FFFBF3"
      />
      <Path d="M83.2001 53.6H36.8V76H83.2001V53.6Z" fill="#F6D45A" />
      <Path
        d="M60 42.8C72.8131 42.8 83.2001 40.6509 83.2001 38C83.2001 35.349 72.8131 33.2 60 33.2C47.187 33.2 36.8 35.349 36.8 38C36.8 40.6509 47.187 42.8 60 42.8Z"
        fill="#FAF2E4"
      />
      <Path
        d="M60 58.4C64.2667 63.2 64.2667 67.7334 60 72C55.7334 67.7334 55.7334 63.2 60 58.4Z"
        fill="#A94242"
      />
    </G>
    <Defs>
      <ClipPath id="clip_troca_leite-condensado">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgLeiteCondensado;
