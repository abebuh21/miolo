import { ESCONDIDO_DO_LEITOR } from '../hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgPaoSirio = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_247_1941)">
      <Path
        d="M105.6 0H14.4C6.4 0 0 6.4 0 14.4V105.6C0 113.5 6.4 120 14.4 120H105.6C113.5 120 120 113.5 120 105.6V14.4C120 6.4 113.5 0 105.6 0Z"
        fill="#E3EBD3"
      />
      <Path
        d="M16 66C16 40 36 28 60 28C84 28 104 40 104 66C104 74 98 78 90 78H30C22 78 16 74 16 66Z"
        fill="#E9C98E"
      />
      <Path
        d="M22 66C22 48 38 36 60 36C82 36 98 48 98 66C98 70 94 72 90 72H30C26 72 22 70 22 66Z"
        fill="#F7E4BC"
      />
      <Path
        d="M38 55C39.6 55 41 53.6 41 52C41 50.3 39.6 49 38 49C36.3 49 35 50.3 35 52C35 53.6 36.3 55 38 55Z"
        fill="#D9A24E"
      />
      <Path
        d="M52 49C53.6 49 55 47.6 55 46C55 44.3 53.6 43 52 43C50.3 43 49 44.3 49 46C49 47.6 50.3 49 52 49Z"
        fill="#D9A24E"
      />
      <Path
        d="M72 51C73.6 51 75 49.6 75 48C75 46.3 73.6 45 72 45C70.3 45 69 46.3 69 48C69 49.6 70.3 51 72 51Z"
        fill="#D9A24E"
      />
      <Path
        d="M84 59C85.6 59 87 57.6 87 56C87 54.3 85.6 53 84 53C82.3 53 81 54.3 81 56C81 57.6 82.3 59 84 59Z"
        fill="#D9A24E"
      />
      <Path
        d="M62 63C63.6 63 65 61.6 65 60C65 58.3 63.6 57 62 57C60.3 57 59 58.3 59 60C59 61.6 60.3 63 62 63Z"
        fill="#D9A24E"
      />
      <Path
        d="M27 67.2L41.1 66.9"
        strokeWidth={3.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#FFFBF3"
      />
      <Path
        d="M86 74H34C31.7 74 30 75.7 30 78C30 80.2 31.7 82 34 82H86C88.2 82 90 80.2 90 78C90 75.7 88.2 74 86 74Z"
        fill="#E9C98E"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_247_1941">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgPaoSirio;
