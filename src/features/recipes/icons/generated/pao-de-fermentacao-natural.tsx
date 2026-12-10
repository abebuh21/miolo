import { ESCONDIDO_DO_LEITOR } from '../hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgPaoDeFermentacaoNatural = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_32_270)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#F7D6CE"
      />
      <Path
        d="M60 94.4C76.7894 94.4 90.4 92.6092 90.4 90.4C90.4 88.1909 76.7894 86.4 60 86.4C43.2105 86.4 29.6 88.1909 29.6 90.4C29.6 92.6092 43.2105 94.4 60 94.4Z"
        fill="#E8C9C0"
      />
      <Path
        d="M60 94.4C76.7894 94.4 90.4 80.7894 90.4 64C90.4 47.2105 76.7894 33.6 60 33.6C43.2105 33.6 29.6 47.2105 29.6 64C29.6 80.7894 43.2105 94.4 60 94.4Z"
        fill="#C8872E"
      />
      <Path
        d="M60 91.2C75.9058 91.2 88.8 78.3058 88.8 62.4C88.8 46.4942 75.9058 33.6 60 33.6C44.0942 33.6 31.2 46.4942 31.2 62.4C31.2 78.3058 44.0942 91.2 60 91.2Z"
        fill="#D9A45B"
      />
      <Path
        d="M44.8 52L75.2 76"
        strokeWidth={4.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#FAF2E4"
      />
      <Path
        d="M75.2 52L44.8 76"
        strokeWidth={4.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#FAF2E4"
      />
      <Path
        d="M38.4 71.6C39.0628 71.6 39.6 71.0627 39.6 70.4C39.6 69.7372 39.0628 69.2 38.4 69.2C37.7373 69.2 37.2 69.7372 37.2 70.4C37.2 71.0627 37.7373 71.6 38.4 71.6Z"
        fill="#FAF2E4"
      />
      <Path
        d="M81.6 54.8C82.2628 54.8 82.8 54.2628 82.8 53.6C82.8 52.9373 82.2628 52.4 81.6 52.4C80.9373 52.4 80.4 52.9373 80.4 53.6C80.4 54.2628 80.9373 54.8 81.6 54.8Z"
        fill="#FAF2E4"
      />
      <Path
        d="M44 45.2C44.6627 45.2 45.2 44.6628 45.2 44C45.2 43.3373 44.6627 42.8 44 42.8C43.3372 42.8 42.8 43.3373 42.8 44C42.8 44.6628 43.3372 45.2 44 45.2Z"
        fill="#FAF2E4"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_32_270">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgPaoDeFermentacaoNatural;
