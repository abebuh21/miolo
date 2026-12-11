import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgOvo = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_ovo)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#F3DFC1"
      />
      <Path
        d="M60.0001 24.8C78.4001 24.8 90.4001 51.2 90.4001 70.4001C90.4001 88.4001 76.8001 98.4 60.0001 98.4C43.2001 98.4 29.6001 88.4001 29.6001 70.4001C29.6001 51.2 41.6001 24.8 60.0001 24.8Z"
        fill="#E9C98E"
      />
      <Path
        d="M56.8 27.616C73.728 27.616 84.768 51.904 84.768 69.568C84.768 86.128 72.256 95.328 56.8 95.328C41.344 95.328 28.832 86.128 28.832 69.568C28.832 51.904 39.872 27.616 56.8 27.616Z"
        fill="#FFFBF3"
      />
      <Path
        d="M44.8 64.8L49.6 48"
        strokeWidth={3.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="white"
      />
    </G>
    <Defs>
      <ClipPath id="clip_troca_ovo">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgOvo;
