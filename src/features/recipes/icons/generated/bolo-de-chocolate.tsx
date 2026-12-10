import { ESCONDIDO_DO_LEITOR } from '../hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgBoloDeChocolate = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_32_369)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#F7D6CE"
      />
      <Path
        d="M81.6 43.2H38.4C32.6562 43.2 28 47.8562 28 53.6V79.2C28 84.9437 32.6562 89.6 38.4 89.6H81.6C87.3438 89.6 92 84.9437 92 79.2V53.6C92 47.8562 87.3438 43.2 81.6 43.2Z"
        fill="#8A5A3C"
      />
      <Path
        d="M26.4 51.2C26.4 39.2 36 33.6 60 33.6C84 33.6 93.6 39.2 93.6 51.2C93.6 56.8 90.4 59.2 85.6 59.2C81.6 59.2 80.8 63.2 76.8 64C72.8 64 72 59.2 67.2 59.2H52.8C48 59.2 46.4 65.6 42.4 65.6C38.4 65.6 37.6 59.2 33.6 59.2C28.8 59.2 26.4 56.8 26.4 51.2Z"
        fill="#4A2C1F"
      />
      <Path
        d="M59.6 37.2C62.6928 37.2 65.2 34.6928 65.2 31.6C65.2 28.5072 62.6928 26 59.6 26C56.5072 26 54 28.5072 54 31.6C54 34.6928 56.5072 37.2 59.6 37.2Z"
        fill="#D96868"
      />
      <Path
        d="M60 25.4L64 19"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#689D4B"
      />
      <Path
        d="M38.4 43.2C42.6667 41.0667 46.9334 40 51.2 40"
        strokeWidth={2.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#8A5A3C"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_32_369">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgBoloDeChocolate;
