import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgManjericao = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_248_2056)">
      <Path
        d="M105.6 0H14.4C6.4 0 0 6.4 0 14.4V105.6C0 113.5 6.4 120 14.4 120H105.6C113.5 120 120 113.5 120 105.6V14.4C120 6.4 113.5 0 105.6 0Z"
        fill="#F7D6CE"
      />
      <Path
        d="M28.3 38.5C43.1 35.8 52.7 47.3 47.6 61.4C32.8 64.1 23.2 52.6 28.3 38.5Z"
        fill="#6E8F52"
      />
      <Path
        d="M91.6 38.5C96.7 52.6 87.1 64.1 72.3 61.4C67.2 47.3 76.8 35.8 91.6 38.5Z"
        fill="#6E8F52"
      />
      <Path
        d="M59.7 30C72.7 37.5 72.7 52.5 59.7 60C46.7 52.5 46.7 37.5 59.7 30Z"
        fill="#8FAE6F"
      />
      <Path
        d="M38.5 59.0C53.5 59.0 61.0 71.9 53.5 84.9C38.4 84.9 30.9 72.0 38.5 59.0Z"
        fill="#8FAE6F"
      />
      <Path
        d="M81.5 59.0C89.0 72.0 81.5 84.9 66.5 84.9C58.9 71.9 66.4 59.0 81.5 59.0Z"
        fill="#8FAE6F"
      />
      <Path
        d="M60 98V56M46 70L60 84L74 70"
        strokeWidth={3.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#6E8F52"
      />
      <Path
        d="M60 35V50"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#B9D08F"
      />
      <Path
        d="M39 66L41 75"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#B9D08F"
      />
      <Path
        d="M81 66L78 75"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#B9D08F"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_248_2056">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgManjericao;
