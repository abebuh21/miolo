import { ESCONDIDO_DO_LEITOR } from '../hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgManteigaCaseira = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_248_1664)">
      <Path
        d="M105.6 0H14.4C6.4 0 0 6.4 0 14.4V105.6C0 113.5 6.4 120 14.4 120H105.6C113.5 120 120 113.5 120 105.6V14.4C120 6.4 113.5 0 105.6 0Z"
        fill="#E3EBD3"
      />
      <Path
        d="M60 96C85.4 96 106 90.6 106 84C106 77.3 85.4 72 60 72C34.5 72 14 77.3 14 84C14 90.6 34.5 96 60 96Z"
        fill="#E9D9C0"
      />
      <Path
        d="M60 92C83.1 92 102 87.5 102 82C102 76.4 83.1 72 60 72C36.8 72 18 76.4 18 82C18 87.5 36.8 92 60 92Z"
        fill="#FFFBF3"
      />
      <Path
        d="M26 62C26 54 94 54 94 62V80C94 88 26 88 26 80V62Z"
        fill="#F0C32A"
      />
      <Path
        d="M60 72C78.7 72 94 67.5 94 62C94 56.4 78.7 52 60 52C41.2 52 26 56.4 26 62C26 67.5 41.2 72 60 72Z"
        fill="#FBE48A"
      />
      <Path
        d="M60 69C75.4 69 88 65.8 88 62C88 58.1 75.4 55 60 55C44.5 55 32 58.1 32 62C32 65.8 44.5 69 60 69Z"
        fill="#F5D45A"
      />
      <Path
        d="M40 63L52 59"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#FFFBF3"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_248_1664">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgManteigaCaseira;
