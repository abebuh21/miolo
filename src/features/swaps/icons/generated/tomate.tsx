import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgTomate = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_248_1988)">
      <Path
        d="M105.6 0H14.4C6.4 0 0 6.4 0 14.4V105.6C0 113.5 6.4 120 14.4 120H105.6C113.5 120 120 113.5 120 105.6V14.4C120 6.4 113.5 0 105.6 0Z"
        fill="#F3DFC1"
      />
      <Path
        d="M60 29.9C84.2 24.4 104.5 42.6 100.4 64.5C96.4 84.6 80.2 91.9 60 91.9C39.7 91.9 23.5 84.6 19.5 64.5C15.4 42.6 35.7 24.4 60 29.9Z"
        fill="#C65A56"
      />
      <Path
        d="M58 32C80 28 96 46 92 66C90 80 80 90 66 92C48 94 30 84 28 66C26 46 40 32 58 32Z"
        fill="#D96B66"
      />
      <Path
        d="M32.0 42L24.6 56.3"
        strokeWidth={3.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#F3A9A4"
      />
      <Path
        d="M44 42L50 38"
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#F3A9A4"
      />
      <Path
        d="M36.4 36.4C43.9 32.3 55.1 35.9 58.6 43.6C51.2 47.7 40.1 44.1 36.4 36.4Z"
        fill="#8FAE6F"
      />
      <Path
        d="M45.7 54.5C48.3 47.8 58.0 41.3 65.2 41.6C62.7 48.3 53.0 54.8 45.7 54.5Z"
        fill="#8FAE6F"
      />
      <Path
        d="M46.1 26.5C52.6 28.3 58.8 36.8 58.5 43.5C52.0 41.8 45.8 33.3 46.1 26.5Z"
        fill="#8FAE6F"
      />
      <Path
        d="M60 28.5C64.2 32.2 64.2 39.8 60 43.5C55.8 39.8 55.8 32.2 60 28.5Z"
        fill="#8FAE6F"
      />
      <Path
        d="M74.3 28.3C76.2 35.9 70.4 44.0 62.6 44.3C60.5 36.8 66.4 28.8 74.3 28.3Z"
        fill="#8FAE6F"
      />
      <Path
        d="M83.5 38.5C80.2 46.1 69.8 49.5 62.8 45.2C66.0 37.6 76.3 34.3 83.5 38.5Z"
        fill="#8FAE6F"
      />
      <Path
        d="M63 28.9C63 27.3 61.6 26 60 26C58.3 26 57 27.3 57 28.9V42.0C57 43.6 58.3 45 60 45C61.6 45 63 43.6 63 42.0V28.9Z"
        fill="#6E8F52"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_248_1988">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgTomate;
