import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgGema = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_gema)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#F3DFC1"
      />
      <Path
        d="M59.8999 87.3999C74.5354 87.3999 86.3999 75.0877 86.3999 59.8999C86.3999 44.7121 74.5354 32.3999 59.8999 32.3999C45.2644 32.3999 33.3999 44.7121 33.3999 59.8999C33.3999 75.0877 45.2644 87.3999 59.8999 87.3999Z"
        fill="#FFFBF3"
      />
      <Path
        d="M60.0001 82.4C72.3713 82.4 82.4001 72.3712 82.4001 60C82.4001 47.6288 72.3713 37.6 60.0001 37.6C47.6289 37.6 37.6001 47.6288 37.6001 60C37.6001 72.3712 47.6289 82.4 60.0001 82.4Z"
        fill="#F3B93A"
      />
      <Path
        d="M48.8 56C49.8667 51.7334 52.2667 48.5334 56 46.4"
        strokeWidth={3.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#FFF3B8"
      />
    </G>
    <Defs>
      <ClipPath id="clip_troca_gema">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgGema;
