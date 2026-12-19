import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgPeitoDeFrango = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_248_1926)">
      <Path
        d="M105.6 0H14.4C6.4 0 0 6.4 0 14.4V105.6C0 113.5 6.4 120 14.4 120H105.6C113.5 120 120 113.5 120 105.6V14.4C120 6.4 113.5 0 105.6 0Z"
        fill="#F3DFC1"
      />
      <Path
        d="M16 65.1C16 49.2 36 40.4 58 42.2C80 43.9 100 51.0 100 65.1C100 79.1 84 88 62 88C40 88 16 80.9 16 65.1Z"
        fill="#F2B8A5"
      />
      <Path
        d="M22 61.9C22 47.9 38 39.9 58 41.9C78 43.9 94 49.9 94 61.9C94 73.9 80 81.9 62 81.9C44 81.9 22 75.9 22 61.9Z"
        fill="#F8D2C4"
      />
      <Path
        d="M33 53.1C48.7 44.6 67.2 47.4 83 56"
        strokeWidth={3.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#FFFBF3"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_248_1926">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgPeitoDeFrango;
