import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgAcucarDeConfeiteiro = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_acucar-de-confeiteiro)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#F7D6CE"
      />
      <Path
        d="M24.8 51.2H95.2001C93.0667 66.6666 81.3334 74.9333 60 76C38.6667 74.9333 26.9334 66.6666 24.8 51.2Z"
        fill="#C98B52"
      />
      <Path
        d="M94.3999 51.2L104.8 40"
        strokeWidth={3.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#8A5A3C"
      />
      <Path
        d="M44.7999 87.2C46.1254 87.2 47.1999 86.1255 47.1999 84.8C47.1999 83.4745 46.1254 82.4 44.7999 82.4C43.4744 82.4 42.3999 83.4745 42.3999 84.8C42.3999 86.1255 43.4744 87.2 44.7999 87.2Z"
        fill="#FFFBF3"
      />
      <Path
        d="M60.0001 91.2C61.3256 91.2 62.4001 90.1255 62.4001 88.8C62.4001 87.4745 61.3256 86.4 60.0001 86.4C58.6746 86.4 57.6001 87.4745 57.6001 88.8C57.6001 90.1255 58.6746 91.2 60.0001 91.2Z"
        fill="#FFFBF3"
      />
      <Path
        d="M75.2 86.4C76.5255 86.4 77.6 85.3255 77.6 84C77.6 82.6745 76.5255 81.6 75.2 81.6C73.8746 81.6 72.8 82.6745 72.8 84C72.8 85.3255 73.8746 86.4 75.2 86.4Z"
        fill="#FFFBF3"
      />
      <Path
        d="M52.8 98.8C53.9046 98.8 54.8 97.9046 54.8 96.8C54.8 95.6955 53.9046 94.8 52.8 94.8C51.6955 94.8 50.8 95.6955 50.8 96.8C50.8 97.9046 51.6955 98.8 52.8 98.8Z"
        fill="#FFFBF3"
      />
      <Path
        d="M68 99.6C69.1046 99.6 70 98.7045 70 97.6C70 96.4954 69.1046 95.6 68 95.6C66.8954 95.6 66 96.4954 66 97.6C66 98.7045 66.8954 99.6 68 99.6Z"
        fill="#FFFBF3"
      />
      <Path
        d="M32 51.2H88"
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#8A5A3C"
      />
    </G>
    <Defs>
      <ClipPath id="clip_troca_acucar-de-confeiteiro">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgAcucarDeConfeiteiro;
