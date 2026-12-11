import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgMel = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_mel)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#F3DFC1"
      />
      <Path
        d="M70.8 42H49.2C43.0144 42 38 47.0144 38 53.2V80.8C38 86.9856 43.0144 92 49.2 92H70.8C76.9856 92 82 86.9856 82 80.8V53.2C82 47.0144 76.9856 42 70.8 42Z"
        fill="#E3A82F"
      />
      <Path
        d="M78.7999 33.2H41.1999C38.5489 33.2 36.3999 35.349 36.3999 38V40.4C36.3999 43.0509 38.5489 45.2 41.1999 45.2H78.7999C81.4509 45.2 83.5999 43.0509 83.5999 40.4V38C83.5999 35.349 81.4509 33.2 78.7999 33.2Z"
        fill="#8A5A3C"
      />
      <Path
        d="M72.4001 60H47.6001C45.391 60 43.6001 61.7909 43.6001 64V76.8C43.6001 79.0091 45.391 80.8 47.6001 80.8H72.4001C74.6092 80.8 76.4001 79.0091 76.4001 76.8V64C76.4001 61.7909 74.6092 60 72.4001 60Z"
        fill="#FFFBF3"
      />
      <Path
        d="M60.0001 62.4L66.4001 66V72.8L60.0001 76.4L53.6001 72.8V66L60.0001 62.4Z"
        fill="#F6D45A"
        strokeWidth={4}
        strokeLinejoin="round"
        stroke="#F6D45A"
      />
    </G>
    <Defs>
      <ClipPath id="clip_troca_mel">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgMel;
