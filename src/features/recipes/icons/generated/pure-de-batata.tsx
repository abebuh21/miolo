import { ESCONDIDO_DO_LEITOR } from '../hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgPureDeBatata = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_245_1744)">
      <Path
        d="M105.6 0H14.4C6.4 0 0 6.4 0 14.4V105.6C0 113.5 6.4 120 14.4 120H105.6C113.5 120 120 113.5 120 105.6V14.4C120 6.4 113.5 0 105.6 0Z"
        fill="#E3EBD3"
      />
      <Path
        d="M22 68H98C98 88 84 100 60 100C36 100 22 88 22 68Z"
        fill="#C98B52"
      />
      <Path
        d="M60 77C80.9 77 98 72.9 98 68C98 63.0 80.9 59 60 59C39.0 59 22 63.0 22 68C22 72.9 39.0 77 60 77Z"
        fill="#A9703F"
      />
      <Path
        d="M26 68C26 46 44 32 60 34C76 32 94 46 94 68C80 74 40 74 26 68Z"
        fill="#FBE48A"
      />
      <Path
        d="M30 80L36 89"
        strokeWidth={3.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#E3A56E"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_245_1744">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgPureDeBatata;
