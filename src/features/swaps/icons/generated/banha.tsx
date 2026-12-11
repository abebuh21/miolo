import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgBanha = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_banha)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#F3DFC1"
      />
      <Path
        d="M70.8 42H49.2C43.0144 42 38 47.0144 38 53.2V80.8C38 86.9856 43.0144 92 49.2 92H70.8C76.9856 92 82 86.9856 82 80.8V53.2C82 47.0144 76.9856 42 70.8 42Z"
        fill="#FFFBF3"
      />
      <Path
        d="M78.8 33.2H41.2C38.5491 33.2 36.4 35.349 36.4 38V40.4C36.4 43.0509 38.5491 45.2 41.2 45.2H78.8C81.451 45.2 83.6 43.0509 83.6 40.4V38C83.6 35.349 81.451 33.2 78.8 33.2Z"
        fill="#8A5A3C"
      />
      <Path
        d="M72.4 60H47.6C45.3908 60 43.6 61.7909 43.6 64V76.8C43.6 79.0091 45.3908 80.8 47.6 80.8H72.4C74.6091 80.8 76.4 79.0091 76.4 76.8V64C76.4 61.7909 74.6091 60 72.4 60Z"
        fill="#F3DFC1"
      />
    </G>
    <Defs>
      <ClipPath id="clip_troca_banha">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgBanha;
