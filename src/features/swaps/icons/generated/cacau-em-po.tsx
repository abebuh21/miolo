import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgCacauEmPo = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_cacau-em-po)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#F3DFC1"
      />
      <G>
        <Path
          d="M45.1237 91.902C55.9354 96.9435 71.3603 86.7475 79.5761 69.1285C87.792 51.5095 85.6877 33.1395 74.8761 28.0979C64.0644 23.0564 48.6395 33.2524 40.4236 50.8714C32.2078 68.4904 34.3121 86.8604 45.1237 91.902Z"
          fill="#8A5A3C"
        />
        <Path
          d="M74.1998 29.548C56.5159 46.0176 47.0493 66.3188 45.7998 90.4519"
          strokeWidth={3.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#6B3E2A"
        />
        <Path
          d="M60.9575 29.5519C47.2682 43.7649 39.2666 60.9243 36.9527 81.0302"
          strokeWidth={2.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#6B3E2A"
        />
        <Path
          d="M82.709 39.6947C80.6205 59.3172 72.6189 76.4766 58.7043 91.173"
          strokeWidth={2.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#6B3E2A"
        />
      </G>
    </G>
    <Defs>
      <ClipPath id="clip_troca_cacau-em-po">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgCacauEmPo;
