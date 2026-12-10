import { ESCONDIDO_DO_LEITOR } from '../hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgPudimDeLeite = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_32_530)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#F3DFC1"
      />
      <Path
        d="M34 94C30 72 36 60 42 56H78C84 60 90 72 86 94C68.6667 98.5333 51.3333 98.5333 34 94Z"
        fill="#FBE27A"
      />
      <Path
        d="M40 56.8C38.4 40 47.2 33.6 60 33.6C72.8 33.6 81.6 40 80 56.8C78.4 64.8 74.4 60.8 72.8 56.8C71.2 52 68.8 60.8 65.6 63.2C62.4 64.8 60.8 56.8 58.4 56.8C56 56.8 55.2 67.2 51.2 67.2C47.2 67.2 47.2 56.8 44.8 56.8C42.4 60.8 40 60.8 40 56.8Z"
        fill="#B85C2C"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_32_530">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgPudimDeLeite;
