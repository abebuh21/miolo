import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgFarinhaDeRosca = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_farinha-de-rosca)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#E3EBD3"
      />
      <Path
        d="M28 60C49.3333 38.6667 70.6667 38.6667 92 60H28Z"
        fill="#E8C48A"
      />
      <Path
        d="M24.8 60H95.2001C93.0667 80.8 81.3334 91.7333 60 92.8C38.6667 91.7333 26.9334 80.8 24.8 60Z"
        fill="#C98B52"
      />
      <Path
        d="M46 53.2C47.1046 53.2 48 52.3045 48 51.2C48 50.0954 47.1046 49.2 46 49.2C44.8954 49.2 44 50.0954 44 51.2C44 52.3045 44.8954 53.2 46 53.2Z"
        fill="#8A5A3C"
      />
      <Path
        d="M60 46.8C61.1046 46.8 62 45.9046 62 44.8C62 43.6955 61.1046 42.8 60 42.8C58.8954 42.8 58 43.6955 58 44.8C58 45.9046 58.8954 46.8 60 46.8Z"
        fill="#8A5A3C"
      />
      <Path
        d="M73.6001 52.4C74.7047 52.4 75.6001 51.5046 75.6001 50.4C75.6001 49.2955 74.7047 48.4 73.6001 48.4C72.4955 48.4 71.6001 49.2955 71.6001 50.4C71.6001 51.5046 72.4955 52.4 73.6001 52.4Z"
        fill="#8A5A3C"
      />
      <Path
        d="M53.9999 56.8C54.8836 56.8 55.5999 56.0836 55.5999 55.2C55.5999 54.3163 54.8836 53.6 53.9999 53.6C53.1162 53.6 52.3999 54.3163 52.3999 55.2C52.3999 56.0836 53.1162 56.8 53.9999 56.8Z"
        fill="#8A5A3C"
      />
      <Path
        d="M67.9999 57.6C68.8836 57.6 69.5999 56.8837 69.5999 56C69.5999 55.1164 68.8836 54.4 67.9999 54.4C67.1162 54.4 66.3999 55.1164 66.3999 56C66.3999 56.8837 67.1162 57.6 67.9999 57.6Z"
        fill="#8A5A3C"
      />
    </G>
    <Defs>
      <ClipPath id="clip_troca_farinha-de-rosca">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgFarinhaDeRosca;
