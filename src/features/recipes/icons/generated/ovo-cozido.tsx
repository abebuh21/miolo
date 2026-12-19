import { ESCONDIDO_DO_LEITOR } from '../hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgOvoCozido = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_245_1706)">
      <Path
        d="M105.6 0H14.4C6.4 0 0 6.4 0 14.4V105.6C0 113.5 6.4 120 14.4 120H105.6C113.5 120 120 113.5 120 105.6V14.4C120 6.4 113.5 0 105.6 0Z"
        fill="#E3EBD3"
      />
      <Path
        d="M40 33C52 33 60 53 60 67C60 80 51 88 40 88C29 88 20 80 20 67C20 53 28 33 40 33Z"
        fill="#FFFBF3"
      />
      <Path
        d="M30 62L34 50"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="white"
      />
      <Path
        d="M80 52C92 52 99 66 99 76C99 88 91 94 80 94C69 94 61 88 61 76C61 66 68 52 80 52Z"
        fill="#FFFBF3"
      />
      <Path
        d="M82 89C88.0 89 93 84.2 93 78.5C93 72.7 88.0 68 82 68C75.9 68 71 72.7 71 78.5C71 84.2 75.9 89 82 89Z"
        fill="#E0B43E"
      />
      <Path
        d="M80 86C84.9 86 89 81.9 89 77C89 72.0 84.9 68 80 68C75.0 68 71 72.0 71 77C71 81.9 75.0 86 80 86Z"
        fill="#F5D45A"
      />
      <Path
        d="M76 75L79 73"
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#FBE48A"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_245_1706">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgOvoCozido;
