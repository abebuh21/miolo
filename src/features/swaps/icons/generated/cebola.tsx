import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgCebola = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_248_1969)">
      <Path
        d="M105.6 0H14.4C6.4 0 0 6.4 0 14.4V105.6C0 113.5 6.4 120 14.4 120H105.6C113.5 120 120 113.5 120 105.6V14.4C120 6.4 113.5 0 105.6 0Z"
        fill="#E3EBD3"
      />
      <Path
        d="M60 26C64 36 70 40 82 50C96 60 98 80 86 92C78 100 68 102 60 102C52 102 42 100 34 92C22 80 24 60 38 50C50 40 56 36 60 26Z"
        fill="#C98B52"
      />
      <Path
        d="M58 30C62 38 68 42 79 51C91 60 93 77 82 89C75 96 66 98 58 98C51 98 43 96 37 89C27 77 29 60 41 51C51 42 55 38 58 30Z"
        fill="#E0A04C"
      />
      <Path
        d="M59 34C44 52 42 78 52 97"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#C98B52"
      />
      <Path
        d="M62 34C76 52 78 78 70 97"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#C98B52"
      />
      <Path
        d="M46 50C34 62 34 82 42 92"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#C98B52"
      />
      <Path
        d="M38 60L36 76"
        strokeWidth={3.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#F3C97A"
      />
      <Path d="M57 31C56 22 60 16 66 14C66 20 64 26 63 31H57Z" fill="#8A5A3A" />
    </G>
    <Defs>
      <ClipPath id="clip0_248_1969">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgCebola;
