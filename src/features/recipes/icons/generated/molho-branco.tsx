import { ESCONDIDO_DO_LEITOR } from '../hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgMolhoBranco = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_247_2618)">
      <Path
        d="M105.6 0H14.4C6.4 0 0 6.4 0 14.4V105.6C0 113.5 6.4 120 14.4 120H105.6C113.5 120 120 113.5 120 105.6V14.4C120 6.4 113.5 0 105.6 0Z"
        fill="#E3EBD3"
      />
      <Path
        d="M107 50H85C82.2 50 80 52.2 80 55C80 57.7 82.2 60 85 60H107C109.7 60 112 57.7 112 55C112 52.2 109.7 50 107 50Z"
        fill="#6B3E26"
      />
      <Path
        d="M16 52H84V84C84 94 76 100 66 100H34C24 100 16 94 16 84V52Z"
        fill="#A89E8E"
      />
      <Path
        d="M85.5 46H14.5C12.0 46 10 48.0 10 50.5C10 52.9 12.0 55 14.5 55H85.5C87.9 55 90 52.9 90 50.5C90 48.0 87.9 46 85.5 46Z"
        fill="#CFC6B8"
      />
      <Path
        d="M50 56C69.8 56 86 52.4 86 48C86 43.5 69.8 40 50 40C30.1 40 14 43.5 14 48C14 52.4 30.1 56 50 56Z"
        fill="#7A6E62"
      />
      <Path
        d="M50 54.7C67.1 54.7 81 52.2 81 49C81 45.7 67.1 43.2 50 43.2C32.8 43.2 19 45.7 19 49C19 52.2 32.8 54.7 50 54.7Z"
        fill="#FFFBF3"
      />
      <Path
        d="M30 49.6C38 46.6 46 50.6 54 47.6C60 45.6 66 48.6 70 49.6"
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#E9D9C0"
      />
      <Path
        d="M24 66V90"
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#C9BFB0"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_247_2618">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgMolhoBranco;
