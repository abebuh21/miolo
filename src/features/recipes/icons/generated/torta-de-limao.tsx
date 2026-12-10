import { ESCONDIDO_DO_LEITOR } from '../hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgTortaDeLimao = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_32_449)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#F3DFC1"
      />
      <Path
        d="M93.6001 70.4H26.4C23.3073 70.4 20.8 72.9072 20.8 76V85.6C20.8 88.6928 23.3073 91.2 26.4 91.2H93.6001C96.6928 91.2 99.2001 88.6928 99.2001 85.6V76C99.2001 72.9072 96.6928 70.4 93.6001 70.4Z"
        fill="#C98B52"
      />
      <Path d="M96 56H24V73.6H96V56Z" fill="#F6E08A" />
      <Path
        d="M21.6 58.4C24.8 41.8667 29.3333 38.6667 35.2 48.8C37.8666 34.9334 42.6666 34.1334 49.6 46.4C54.4 30.9334 59.7333 30.9334 65.6 46.4C72 34.1334 77.3333 34.9334 81.6 48.8C87.4666 39.7334 93.0666 42.9334 98.4 58.4H21.6Z"
        fill="#FFFBF3"
      />
      <Path
        d="M34.4 42C35.5046 42 36.4 41.1046 36.4 40C36.4 38.8954 35.5046 38 34.4 38C33.2955 38 32.4 38.8954 32.4 40C32.4 41.1046 33.2955 42 34.4 42Z"
        fill="#E8B65C"
      />
      <Path
        d="M52 34.8C53.1046 34.8 54 33.9046 54 32.8C54 31.6955 53.1046 30.8 52 30.8C50.8954 30.8 50 31.6955 50 32.8C50 33.9046 50.8954 34.8 52 34.8Z"
        fill="#E8B65C"
      />
      <Path
        d="M75.2 36.4C76.3045 36.4 77.2 35.5046 77.2 34.4C77.2 33.2955 76.3045 32.4 75.2 32.4C74.0954 32.4 73.2 33.2955 73.2 34.4C73.2 35.5046 74.0954 36.4 75.2 36.4Z"
        fill="#E8B65C"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_32_449">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgTortaDeLimao;
