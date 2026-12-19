import { ESCONDIDO_DO_LEITOR } from '../hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgCoxinha = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_245_2544)">
      <Path
        d="M105.6 0H14.4C6.4 0 0 6.4 0 14.4V105.6C0 113.5 6.4 120 14.4 120H105.6C113.5 120 120 113.5 120 105.6V14.4C120 6.4 113.5 0 105.6 0Z"
        fill="#F7D6CE"
      />
      <Path
        d="M60 22.3C72.6 34.9 93.6 53.8 91.5 74.8C89.4 91.6 76.8 97.9 60 97.9C43.2 97.9 30.6 91.6 28.5 74.8C26.4 53.8 47.4 34.9 60 22.3Z"
        fill="#E0A04C"
      />
      <Path
        d="M58 30C43.1 42.5 30.8 57.2 33.3 74.0C34.5 84.5 38.2 90.8 45.6 94C38.2 76.1 40.7 48.8 58 30Z"
        fill="#F0C27A"
      />
      <Path
        d="M51.6 59.2C52.4 59.2 53.2 58.4 53.2 57.6C53.2 56.7 52.4 56 51.6 56C50.7 56 50 56.7 50 57.6C50 58.4 50.7 59.2 51.6 59.2Z"
        fill="#A9703F"
      />
      <Path
        d="M68 45.5C68.8 45.5 69.6 44.8 69.6 43.9C69.6 43.1 68.8 42.3 68 42.3C67.1 42.3 66.4 43.1 66.4 43.9C66.4 44.8 67.1 45.5 68 45.5Z"
        fill="#A9703F"
      />
      <Path
        d="M76.6 79.2C77.4 79.2 78.2 78.4 78.2 77.6C78.2 76.7 77.4 76 76.6 76C75.7 76 75 76.7 75 77.6C75 78.4 75.7 79.2 76.6 79.2Z"
        fill="#A9703F"
      />
      <Path
        d="M54.6 88.2C55.4 88.2 56.2 87.4 56.2 86.6C56.2 85.7 55.4 85 54.6 85C53.7 85 53 85.7 53 86.6C53 87.4 53.7 88.2 54.6 88.2Z"
        fill="#A9703F"
      />
      <Path
        d="M65.6 68.2C66.4 68.2 67.2 67.4 67.2 66.6C67.2 65.7 66.4 65 65.6 65C64.7 65 64 65.7 64 66.6C64 67.4 64.7 68.2 65.6 68.2Z"
        fill="#A9703F"
      />
      <Path
        d="M38.0 75.4L38.4 62.0"
        strokeWidth={3.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#FBE3B0"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_245_2544">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgCoxinha;
