import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgBaunilha = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_baunilha)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#F3DFC1"
      />
      <Path
        d="M28 99.9999C49.3333 78.6666 72 76.7999 96 94.3999"
        strokeWidth={4.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#4A2C1F"
      />
      <Path
        d="M33.6001 92.8C52.2668 73.6 72.0001 71.2 92.8001 85.6"
        strokeWidth={3.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#6B3E2A"
      />
      <Path
        d="M59.9999 43.2C65.3018 43.2 69.5999 38.9019 69.5999 33.6C69.5999 28.2981 65.3018 24 59.9999 24C54.698 24 50.3999 28.2981 50.3999 33.6C50.3999 38.9019 54.698 43.2 59.9999 43.2Z"
        fill="#FFFBF3"
      />
      <Path
        d="M72.932 52.596C78.234 52.596 82.532 48.2979 82.532 42.996C82.532 37.6941 78.234 33.396 72.932 33.396C67.6301 33.396 63.332 37.6941 63.332 42.996C63.332 48.2979 67.6301 52.596 72.932 52.596Z"
        fill="#FFFBF3"
      />
      <Path
        d="M67.9921 67.8C73.294 67.8 77.5921 63.5019 77.5921 58.2C77.5921 52.898 73.294 48.6 67.9921 48.6C62.6902 48.6 58.3921 52.898 58.3921 58.2C58.3921 63.5019 62.6902 67.8 67.9921 67.8Z"
        fill="#FFFBF3"
      />
      <Path
        d="M52.0041 67.8C57.306 67.8 61.604 63.5019 61.604 58.2C61.604 52.898 57.306 48.6 52.0041 48.6C46.7021 48.6 42.4041 52.898 42.4041 58.2C42.4041 63.5019 46.7021 67.8 52.0041 67.8Z"
        fill="#FFFBF3"
      />
      <Path
        d="M47.0641 52.596C52.366 52.596 56.6641 48.2979 56.6641 42.996C56.6641 37.6941 52.366 33.396 47.0641 33.396C41.7622 33.396 37.4641 37.6941 37.4641 42.996C37.4641 48.2979 41.7622 52.596 47.0641 52.596Z"
        fill="#FFFBF3"
      />
      <Path
        d="M60.0001 53.6C63.5347 53.6 66.4001 50.7347 66.4001 47.2C66.4001 43.6654 63.5347 40.8 60.0001 40.8C56.4655 40.8 53.6001 43.6654 53.6001 47.2C53.6001 50.7347 56.4655 53.6 60.0001 53.6Z"
        fill="#F6D45A"
      />
    </G>
    <Defs>
      <ClipPath id="clip_troca_baunilha">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgBaunilha;
