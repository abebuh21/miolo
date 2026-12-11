import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgAzeite = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_azeite)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#E3EBD3"
      />
      <Path
        d="M40 48C40 44.8 41.8667 42.1334 45.6 40L52.8 36.8V28.8H67.2V36.8L74.4 40C78.1333 42.1334 80 44.8 80 48V88.8C80 93.0667 77.8667 95.2001 73.6 95.2001H46.4C42.1333 95.2001 40 93.0667 40 88.8V48Z"
        fill="#7FA55C"
      />
      <Path
        d="M66.3999 22.4H53.5999C51.8326 22.4 50.3999 23.8327 50.3999 25.6V28C50.3999 29.7673 51.8326 31.2 53.5999 31.2H66.3999C68.1672 31.2 69.5999 29.7673 69.5999 28V25.6C69.5999 23.8327 68.1672 22.4 66.3999 22.4Z"
        fill="#6B3E2A"
      />
      <Path d="M80 59.2H40V80H80V59.2Z" fill="#FFFBF3" />
      <Path
        opacity={0.5}
        d="M46.3999 52.8V86"
        strokeWidth={2.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="white"
      />
      <Path
        d="M60 76.8C63.7555 76.8 66.8 73.7555 66.8 70C66.8 66.2444 63.7555 63.2 60 63.2C56.2444 63.2 53.2 66.2444 53.2 70C53.2 73.7555 56.2444 76.8 60 76.8Z"
        fill="#4A6B33"
      />
      <Path
        d="M60 64V59.2"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#8A5A3C"
      />
    </G>
    <Defs>
      <ClipPath id="clip_troca_azeite">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgAzeite;
