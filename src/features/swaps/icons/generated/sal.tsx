import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgSal = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_sal)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#F7D6CE"
      />
      <Path
        d="M40 49.6H79.9999L84.7999 89.6C84.7999 93.3333 82.9333 95.2 79.1999 95.2H40.8C37.0666 95.2 35.2 93.3333 35.2 89.6L40 49.6Z"
        fill="#FFFBF3"
      />
      <Path
        d="M41.6001 49.6C41.6001 38.9333 47.7334 33.6 60.0001 33.6C72.2668 33.6 78.4001 38.9333 78.4001 49.6H41.6001Z"
        fill="#91AE6E"
      />
      <Path
        d="M52 43.6C53.1046 43.6 54 42.7045 54 41.6C54 40.4954 53.1046 39.6 52 39.6C50.8954 39.6 50 40.4954 50 41.6C50 42.7045 50.8954 43.6 52 43.6Z"
        fill="#FFFBF3"
      />
      <Path
        d="M60 41.2C61.1046 41.2 62 40.3045 62 39.2C62 38.0954 61.1046 37.2 60 37.2C58.8954 37.2 58 38.0954 58 39.2C58 40.3045 58.8954 41.2 60 41.2Z"
        fill="#FFFBF3"
      />
      <Path
        d="M68 43.6C69.1046 43.6 70 42.7045 70 41.6C70 40.4954 69.1046 39.6 68 39.6C66.8954 39.6 66 40.4954 66 41.6C66 42.7045 66.8954 43.6 68 43.6Z"
        fill="#FFFBF3"
      />
      <Path
        d="M49.6 90.4C50.4837 90.4 51.2 89.6836 51.2 88.8C51.2 87.9163 50.4837 87.2 49.6 87.2C48.7163 87.2 48 87.9163 48 88.8C48 89.6836 48.7163 90.4 49.6 90.4Z"
        fill="#E9D9C0"
      />
      <Path
        d="M70.4 87.2C71.2837 87.2 72 86.4837 72 85.6C72 84.7163 71.2837 84 70.4 84C69.5164 84 68.8 84.7163 68.8 85.6C68.8 86.4837 69.5164 87.2 70.4 87.2Z"
        fill="#E9D9C0"
      />
    </G>
    <Defs>
      <ClipPath id="clip_troca_sal">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgSal;
