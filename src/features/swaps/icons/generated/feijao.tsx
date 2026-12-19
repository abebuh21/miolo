import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgFeijao = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_248_1819)">
      <Path
        d="M105.6 0H14.4C6.4 0 0 6.4 0 14.4V105.6C0 113.5 6.4 120 14.4 120H105.6C113.5 120 120 113.5 120 105.6V14.4C120 6.4 113.5 0 105.6 0Z"
        fill="#F7D6CE"
      />
      <Path
        d="M27.1 50.1C22.8 40.8 32.9 34.2 43.5 33.0C54.2 31.8 60.9 38.0 61.4 47.2C61.2 54.8 53.5 58.4 48.3 55.2C43.0 52.0 39.1 55.7 33.8 56.3C30.0 56.2 28.5 53.1 27.1 50.1Z"
        fill="#8A5A3A"
      />
      <Path
        d="M35.6 55.5C35.6 51.4 41.5 48.7 44.8 51.2C44.6 55.4 38.7 58.1 35.6 55.5Z"
        fill="#F1DDB4"
      />
      <Path
        d="M66.0 47.7C70.3 38.4 81.8 41.9 89.6 49.3C97.4 56.7 96.9 65.9 90.2 72.1C84.3 76.8 76.6 73.3 75.6 67.2C74.7 61.1 69.4 60.5 65.5 56.8C63.1 53.8 64.5 50.8 66.0 47.7Z"
        fill="#8A5A3A"
      />
      <Path
        d="M67.3 57.7C70.4 55.0 76.3 57.8 76.5 62.0C73.1 64.5 67.3 61.7 67.3 57.7Z"
        fill="#F1DDB4"
      />
      <Path
        d="M69.3 84.8C71.9 94.7 60.8 99.4 50.1 98.8C39.4 98.1 33.9 90.8 35.0 81.7C36.5 74.3 44.7 72.1 49.3 76.1C53.9 80.1 58.4 77.2 63.8 77.5C67.5 78.3 68.4 81.6 69.3 84.8Z"
        fill="#8A5A3A"
      />
      <Path
        d="M61.8 78.0C61.2 82.0 54.9 83.7 52.0 80.7C53.0 76.6 59.2 74.9 61.8 78.0Z"
        fill="#F1DDB4"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_248_1819">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgFeijao;
