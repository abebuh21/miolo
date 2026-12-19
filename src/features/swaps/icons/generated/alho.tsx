import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgAlho = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_248_1979)">
      <Path
        d="M105.6 0H14.4C6.4 0 0 6.4 0 14.4V105.6C0 113.5 6.4 120 14.4 120H105.6C113.5 120 120 113.5 120 105.6V14.4C120 6.4 113.5 0 105.6 0Z"
        fill="#F7D6CE"
      />
      <Path
        d="M60 26C66 34 66 38 66 42C84 44 100 60 96 78C92 94 76 98 60 98C44 98 28 94 24 78C20 60 36 44 54 42C54 38 54 34 60 26Z"
        fill="#EDE3D0"
      />
      <Path d="M60 44C70 56 74 78 60 96C46 78 50 56 60 44Z" fill="#FBF3E0" />
      <Path
        d="M54 42C40 54 36 78 46 94C34 90 28 82 26 76C22 62 34 48 54 42Z"
        fill="#FBF3E0"
      />
      <Path
        d="M66 42C80 54 84 78 74 94C86 90 92 82 94 76C98 62 86 48 66 42Z"
        fill="#FBF3E0"
      />
      <Path
        d="M36 62L38 76"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#FFFBF3"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_248_1979">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgAlho;
