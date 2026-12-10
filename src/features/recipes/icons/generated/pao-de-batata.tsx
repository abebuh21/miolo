import { ESCONDIDO_DO_LEITOR } from '../hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgPaoDeBatata = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_32_300)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#E3EBD3"
      />
      <Path
        d="M54.4 86.4C72.5149 86.4 87.2 74.9384 87.2 60.8C87.2 46.6615 72.5149 35.2 54.4 35.2C36.285 35.2 21.6 46.6615 21.6 60.8C21.6 74.9384 36.285 86.4 54.4 86.4Z"
        fill="#C8872E"
      />
      <Path
        d="M54.4 83.2C71.6313 83.2 85.6 72.4548 85.6 59.2C85.6 45.9451 71.6313 35.2 54.4 35.2C37.1687 35.2 23.2 45.9451 23.2 59.2C23.2 72.4548 37.1687 83.2 54.4 83.2Z"
        fill="#E8B65C"
      />
      <Path
        d="M40 48C49.6 42.6667 59.2 42.6667 68.8 48"
        strokeWidth={3.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#FCEA9B"
      />
      <Path
        d="M87.2 90.4C95.5947 90.4 102.4 85.3856 102.4 79.2C102.4 73.0144 95.5947 68 87.2 68C78.8053 68 72 73.0144 72 79.2C72 85.3856 78.8053 90.4 87.2 90.4Z"
        fill="#C9A06A"
      />
      <Path
        d="M82.4 79.2C83.2836 79.2 84 78.4837 84 77.6C84 76.7163 83.2836 76 82.4 76C81.5163 76 80.8 76.7163 80.8 77.6C80.8 78.4837 81.5163 79.2 82.4 79.2Z"
        fill="#8A5A3C"
      />
      <Path
        d="M90.4 84C91.2836 84 92 83.2837 92 82.4C92 81.5164 91.2836 80.8 90.4 80.8C89.5163 80.8 88.8 81.5164 88.8 82.4C88.8 83.2837 89.5163 84 90.4 84Z"
        fill="#8A5A3C"
      />
      <Path
        d="M88 76.8C88.8836 76.8 89.6 76.0836 89.6 75.2C89.6 74.3163 88.8836 73.6 88 73.6C87.1163 73.6 86.4 74.3163 86.4 75.2C86.4 76.0836 87.1163 76.8 88 76.8Z"
        fill="#8A5A3C"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_32_300">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgPaoDeBatata;
