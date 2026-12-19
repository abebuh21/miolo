import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgBacon = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_248_1936)">
      <Path
        d="M105.6 0H14.4C6.4 0 0 6.4 0 14.4V105.6C0 113.5 6.4 120 14.4 120H105.6C113.5 120 120 113.5 120 105.6V14.4C120 6.4 113.5 0 105.6 0Z"
        fill="#E3EBD3"
      />
      <Path
        d="M11.6 43.3C25.0 34.4 34.1 49.8 47.5 40.8C60.9 31.8 70.0 47.2 83.4 38.3C91.1 33.7 99.2 35.2 107.3 36.6L108.3 50.6C100.2 49.1 92.1 47.7 84.4 52.3C71.0 61.2 61.9 45.8 48.5 54.8C35.1 63.7 26.0 48.3 12.6 57.3L11.6 43.3Z"
        fill="#D96B66"
      />
      <Path
        d="M11.9 47.3C25.3 38.3 34.4 53.8 47.8 44.8C61.2 35.8 70.3 51.2 83.7 42.3C91.4 37.7 99.5 39.2 107.6 40.6L107.9 44.6C99.8 43.2 91.7 41.7 84.0 46.3C70.6 55.2 61.5 39.8 48.0 48.8C34.6 57.7 25.5 42.3 12.1 51.3L11.9 47.3Z"
        fill="#F7D6CE"
      />
      <Path
        d="M9.6 69.3C23.0 60.4 32.1 75.8 45.5 66.8C58.9 57.8 68.0 73.2 81.4 64.3C89.1 59.7 97.2 61.2 105.3 62.6L106.3 76.6C98.2 75.1 90.1 73.7 82.4 78.3C69.0 87.2 59.9 71.8 46.5 80.8C33.1 89.7 24.0 74.3 10.6 83.3L9.6 69.3Z"
        fill="#D96B66"
      />
      <Path
        d="M9.9 73.3C23.3 64.3 32.4 79.8 45.8 70.8C59.2 61.8 68.3 77.2 81.7 68.3C89.4 63.7 97.5 65.2 105.6 66.6L105.9 70.6C97.8 69.2 89.7 67.7 82.0 72.3C68.6 81.2 59.5 65.8 46.0 74.8C32.6 83.7 23.5 68.3 10.1 77.3L9.9 73.3Z"
        fill="#F7D6CE"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_248_1936">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgBacon;
