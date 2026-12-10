import { ESCONDIDO_DO_LEITOR } from '../hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgPaoDeLeiteMacio = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_32_224)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#E3EBD3"
      />
      <Path
        d="M22 82C20 60 38 40 60 40C82 40 100 60 98 82C98 90 88 93.6 60 93.6C32 93.6 22 90 22 82Z"
        fill="#A9703F"
      />
      <Path
        d="M22 80C20 60 38 40 60 40C82 40 100 60 98 80C80 85.6 40 85.6 22 80Z"
        fill="#C98B52"
      />
      <Path
        d="M39.2 49.6C42.4 48 45.6 48 47.2 49.6L44.8 64C44 66.4 41.6 66.4 40.8 64L39.2 49.6Z"
        fill="#FAF2E4"
      />
      <Path
        d="M55.2 44.8C58.4 43.2 61.6 43.2 63.2 44.8L60.8 60C60 62.4 57.6 62.4 56.8 60L55.2 44.8Z"
        fill="#FAF2E4"
      />
      <Path
        d="M71.2 45.6C74.4 44.8 77.6 45.6 78.4 48L76 60.8C75.2 63.2 72.8 63.2 72 60.8L71.2 45.6Z"
        fill="#FAF2E4"
      />
      <Path
        d="M83.2 53.6C85.6 53.6 88 55.2 88 57.6L86.4 66.4C85.6 68 84 68 83.2 66.4V53.6Z"
        fill="#FAF2E4"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_32_224">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgPaoDeLeiteMacio;
