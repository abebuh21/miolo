import { ESCONDIDO_DO_LEITOR } from '../hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgMousseDeAbacateComCacau = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_245_2178)">
      <Path
        d="M105.6 0H14.4C6.4 0 0 6.4 0 14.4V105.6C0 113.5 6.4 120 14.4 120H105.6C113.5 120 120 113.5 120 105.6V14.4C120 6.4 113.5 0 105.6 0Z"
        fill="#E3EBD3"
      />
      <Path
        d="M40 39H80L74 85C74 87.6 72.6 89 70 89H50C47.3 89 46 87.6 46 85L40 39Z"
        fill="#FFFBF3"
      />
      <Path
        d="M42 49H78L73 84C73 86 72 87 70 87H50C48 87 47 86 47 84L42 49Z"
        fill="#6B3E26"
      />
      <Path
        d="M49 56L51 82"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#9A6A4A"
      />
      <Path
        d="M78 42C94 42 100 60 98 74C96 90 86 96 78 96C70 96 60 90 58 74C56 60 64 42 78 42Z"
        fill="#6E8F52"
      />
      <Path
        d="M78 46C91 46 96 62 94 74C92 86 84 92 78 92C72 92 64 86 62 74C60 62 66 46 78 46Z"
        fill="#C9DB8A"
      />
      <Path
        d="M78 84C83.5 84 88 79.5 88 74C88 68.4 83.5 64 78 64C72.4 64 68 68.4 68 74C68 79.5 72.4 84 78 84Z"
        fill="#7A4A2D"
      />
      <Path
        d="M74 70L77 68"
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#C98B52"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_245_2178">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgMousseDeAbacateComCacau;
