import { ESCONDIDO_DO_LEITOR } from '../hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgQuindim = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_247_2334)">
      <Path
        d="M105.6 0H14.4C6.4 0 0 6.4 0 14.4V105.6C0 113.5 6.4 120 14.4 120H105.6C113.5 120 120 113.5 120 105.6V14.4C120 6.4 113.5 0 105.6 0Z"
        fill="#F3DFC1"
      />
      <Path
        d="M18 80C18 72 28 70 42 70H78C92 70 102 72 102 80C102 90 88 98 60 98C32 98 18 90 18 80Z"
        fill="#D9B87A"
      />
      <Path
        d="M18 80C18 72 28 70 42 70H70C60 76 50 86 44 96C28 94 18 88 18 80Z"
        fill="#EBD39B"
      />
      <Path
        d="M24 74C24 48 40 32 60 32C80 32 96 48 96 74C96 78 88 80 60 80C32 80 24 78 24 74Z"
        fill="#E6A324"
      />
      <Path
        d="M26 72C26 50 40 35 58 34C74 34 90 46 92 66C92 72 90 74 86 75C70 77 44 77 26 72Z"
        fill="#F8CB48"
      />
      <Path
        d="M36 54L44 42"
        strokeWidth={4.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#FFF2B0"
      />
      <Path
        d="M34 63.7C34.9 63.7 35.7 62.9 35.7 62C35.7 61.0 34.9 60.2 34 60.2C33.0 60.2 32.2 61.0 32.2 62C32.2 62.9 33.0 63.7 34 63.7Z"
        fill="#FFF2B0"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_247_2334">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgQuindim;
