import { ESCONDIDO_DO_LEITOR } from '../hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgOmeleteSimples = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_245_1731)">
      <Path
        d="M105.6 0H14.4C6.4 0 0 6.4 0 14.4V105.6C0 113.5 6.4 120 14.4 120H105.6C113.5 120 120 113.5 120 105.6V14.4C120 6.4 113.5 0 105.6 0Z"
        fill="#F7D6CE"
      />
      <Path
        d="M60 104C84.3 104 104 84.3 104 60C104 35.6 84.3 16 60 16C35.6 16 16 35.6 16 60C16 84.3 35.6 104 60 104Z"
        fill="#E9D9C0"
      />
      <Path
        d="M60 99C81.5 99 99 81.5 99 60C99 38.4 81.5 21 60 21C38.4 21 21 38.4 21 60C21 81.5 38.4 99 60 99Z"
        fill="#FFFBF3"
      />
      <Path
        d="M20 64C20 42 38 32 60 32C82 32 100 42 100 64C100 74 90 82 60 82C30 82 20 74 20 64Z"
        fill="#E0B43E"
      />
      <Path
        d="M20 62C20 42 38 32 60 32C82 32 100 42 100 62C80 70 40 70 20 62Z"
        fill="#F5D45A"
      />
      <Path
        d="M20 62C34 70 86 70 100 62C100 66 90 72 82 74C70 78 50 78 38 74C30 72 20 66 20 62Z"
        fill="#E39A4D"
      />
      <Path
        d="M34 48C44 42 54 40 66 40"
        strokeWidth={3.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#FBE48A"
      />
      <Path
        d="M70 50L74 48M50 54L54 52M82 56L86 55"
        strokeWidth={2.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#6E8F52"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_245_1731">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgOmeleteSimples;
