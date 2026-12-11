import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgIogurte = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_iogurte)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#E3EBD3"
      />
      <Path
        d="M36.8 43.2H83.2001L77.6 90.4C77.0667 93.6 75.2001 95.2 72 95.2H48C44.8 95.2 42.9334 93.6 42.4 90.4L36.8 43.2Z"
        fill="#FFFBF3"
      />
      <Path
        d="M81.2 36.8H38.8C36.37 36.8 34.4 38.77 34.4 41.2C34.4 43.6301 36.37 45.6 38.8 45.6H81.2C83.6301 45.6 85.6 43.6301 85.6 41.2C85.6 38.77 83.6301 36.8 81.2 36.8Z"
        fill="#D96868"
      />
      <Path d="M80.4 60.8H39.6V74.4H80.4V60.8Z" fill="#F7D6CE" />
      <Path
        d="M60 72C62.43 72 64.4 70.03 64.4 67.6C64.4 65.1699 62.43 63.2 60 63.2C57.5699 63.2 55.6 65.1699 55.6 67.6C55.6 70.03 57.5699 72 60 72Z"
        fill="#D96868"
      />
      <Path
        d="M73.6 28L68 39.2"
        strokeWidth={3.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#C98B52"
      />
    </G>
    <Defs>
      <ClipPath id="clip_troca_iogurte">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgIogurte;
