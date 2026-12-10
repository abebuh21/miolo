import { ESCONDIDO_DO_LEITOR } from '../hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgMousseDeMaracuja = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_32_568)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#E3EBD3"
      />
      <Path
        d="M36.8 35.2H83.2L76.8 76.8C65.6 84.2666 54.4 84.2666 43.2 76.8L36.8 35.2Z"
        fill="#FFFBF3"
      />
      <Path
        d="M40 44.8H80L75.2 75.2C65.0667 81.0667 54.9333 81.0667 44.8 75.2L40 44.8Z"
        fill="#F3C94F"
      />
      <Path
        d="M52 62C53.1046 62 54 61.1046 54 60C54 58.8954 53.1046 58 52 58C50.8954 58 50 58.8954 50 60C50 61.1046 50.8954 62 52 62Z"
        fill="#6B3E2A"
      />
      <Path
        d="M66.4 56.4C67.5046 56.4 68.4 55.5046 68.4 54.4C68.4 53.2955 67.5046 52.4 66.4 52.4C65.2955 52.4 64.4 53.2955 64.4 54.4C64.4 55.5046 65.2955 56.4 66.4 56.4Z"
        fill="#6B3E2A"
      />
      <Path
        d="M60 70.8C61.1046 70.8 62 69.9046 62 68.8C62 67.6955 61.1046 66.8 60 66.8C58.8954 66.8 58 67.6955 58 68.8C58 69.9046 58.8954 70.8 60 70.8Z"
        fill="#6B3E2A"
      />
      <Path
        d="M72.8 68.4C73.9046 68.4 74.8 67.5046 74.8 66.4C74.8 65.2955 73.9046 64.4 72.8 64.4C71.6954 64.4 70.8 65.2955 70.8 66.4C70.8 67.5046 71.6954 68.4 72.8 68.4Z"
        fill="#6B3E2A"
      />
      <Path d="M62.4 81.6H57.6V93.6H62.4V81.6Z" fill="#E9D9C0" />
      <Path
        d="M60 98.8C69.2784 98.8 76.8 97.1882 76.8 95.2C76.8 93.2118 69.2784 91.6 60 91.6C50.7216 91.6 43.2 93.2118 43.2 95.2C43.2 97.1882 50.7216 98.8 60 98.8Z"
        fill="#E9D9C0"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_32_568">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgMousseDeMaracuja;
