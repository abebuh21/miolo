import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgPolvilho = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_polvilho)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#E3EBD3"
      />
      <Path
        d="M60 93.6C81.6496 93.6 99.2001 90.3764 99.2001 86.4C99.2001 82.4235 81.6496 79.2 60 79.2C38.3505 79.2 20.8 82.4235 20.8 86.4C20.8 90.3764 38.3505 93.6 60 93.6Z"
        fill="#E9D9C0"
      />
      <Path
        d="M24.8 85.6C48.2667 39.2 71.7334 39.2 95.2001 85.6H24.8Z"
        fill="#FFFBF3"
      />
      <Path
        d="M48 70C49.1046 70 50 69.1046 50 68C50 66.8954 49.1046 66 48 66C46.8954 66 46 66.8954 46 68C46 69.1046 46.8954 70 48 70Z"
        fill="#E9D9C0"
      />
      <Path
        d="M64 62C65.1046 62 66 61.1046 66 60C66 58.8954 65.1046 58 64 58C62.8954 58 62 58.8954 62 60C62 61.1046 62.8954 62 64 62Z"
        fill="#E9D9C0"
      />
      <Path
        d="M74.4 76.4C75.5046 76.4 76.4 75.5046 76.4 74.4C76.4 73.2955 75.5046 72.4 74.4 72.4C73.2955 72.4 72.4 73.2955 72.4 74.4C72.4 75.5046 73.2955 76.4 74.4 76.4Z"
        fill="#E9D9C0"
      />
    </G>
    <Defs>
      <ClipPath id="clip_troca_polvilho">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgPolvilho;
