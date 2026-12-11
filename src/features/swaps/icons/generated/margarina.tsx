import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgMargarina = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_margarina)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#E3EBD3"
      />
      <Path
        d="M83.1999 50H36.8C31.498 50 27.2 54.2981 27.2 59.6V80.4C27.2 85.7019 31.498 90 36.8 90H83.1999C88.5019 90 92.7999 85.7019 92.7999 80.4V59.6C92.7999 54.2981 88.5019 50 83.1999 50Z"
        fill="#F6D45A"
      />
      <Path
        d="M89.2001 40H30.8C27.4863 40 24.8 42.6863 24.8 46V47.6C24.8 50.9137 27.4863 53.6 30.8 53.6H89.2001C92.5138 53.6 95.2001 50.9137 95.2001 47.6V46C95.2001 42.6863 92.5138 40 89.2001 40Z"
        fill="#D96868"
      />
      <Path
        opacity={0.5}
        d="M44 67.2C49.7437 67.2 54.4 65.7674 54.4 64C54.4 62.2327 49.7437 60.8 44 60.8C38.2562 60.8 33.6 62.2327 33.6 64C33.6 65.7674 38.2562 67.2 44 67.2Z"
        fill="white"
      />
    </G>
    <Defs>
      <ClipPath id="clip_troca_margarina">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgMargarina;
