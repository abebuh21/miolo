import { ESCONDIDO_DO_LEITOR } from '../hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgFrangoGrelhado = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_245_1758)">
      <Path
        d="M105.6 0H14.4C6.4 0 0 6.4 0 14.4V105.6C0 113.5 6.4 120 14.4 120H105.6C113.5 120 120 113.5 120 105.6V14.4C120 6.4 113.5 0 105.6 0Z"
        fill="#F3DFC1"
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
        d="M26 62C26 46 42 38 60 40C80 40 94 50 94 64C94 78 78 82.5 58 80.5C40 80.5 26 76 26 62Z"
        fill="#A9703F"
      />
      <Path
        d="M30 60C32 48 44 42 60 44C76 44 88 52 88 62C86 72 74 76 58 76C42 76 30 70 30 60Z"
        fill="#E0A04C"
      />
      <Path
        d="M42.5 50.5L54 72M57 48L66.5 70.5M70 49.5L76.5 65"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#A9703F"
      />
      <Path
        d="M33 59L37 53"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#F3C97A"
      />
      <Path
        d="M52.2 83.8C58.0 83.9 61.0 89.1 58.2 94.2C52.4 94.1 49.4 88.9 52.2 83.8Z"
        fill="#6E8F52"
      />
      <Path
        d="M73.2 71.1C79.5 75.4 79.2 83.7 72.7 87.7C66.5 83.3 66.7 75.0 73.2 71.1Z"
        fill="#6E8F52"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_245_1758">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgFrangoGrelhado;
