import { ESCONDIDO_DO_LEITOR } from '../hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgTortaDeFrango = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_32_488)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#F3DFC1"
      />
      <Path
        d="M94.4 76.8H25.6C22.0654 76.8 19.2 79.6654 19.2 83.2V84.8C19.2 88.3347 22.0654 91.2 25.6 91.2H94.4C97.9346 91.2 100.8 88.3347 100.8 84.8V83.2C100.8 79.6654 97.9346 76.8 94.4 76.8Z"
        fill="#C98B52"
      />
      <Path
        d="M22.4 80.8C22.4 51.2 41.6 36.8 60 36.8C78.4 36.8 97.6 51.2 97.6 80.8H22.4Z"
        fill="#D9A45B"
      />
      <Path
        d="M47.2 50.4L51.2 64"
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#FAF2E4"
      />
      <Path
        d="M60 45.6V64"
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#FAF2E4"
      />
      <Path
        d="M72.8 50.4L68.8 64"
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#FAF2E4"
      />
      <Path
        d="M33.6 64C34.1333 57.0666 37.0666 50.9333 42.4 45.6"
        strokeWidth={2.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#F3C94F"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_32_488">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgTortaDeFrango;
