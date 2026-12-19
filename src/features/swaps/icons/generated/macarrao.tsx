import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgMacarrao = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_248_1778)">
      <Path
        d="M105.6 0H14.4C6.4 0 0 6.4 0 14.4V105.6C0 113.5 6.4 120 14.4 120H105.6C113.5 120 120 113.5 120 105.6V14.4C120 6.4 113.5 0 105.6 0Z"
        fill="#F7D6CE"
      />
      <Path
        d="M36 25C36 23.3 34.6 22 33 22C31.3 22 30 23.3 30 25V95C30 96.6 31.3 98 33 98C34.6 98 36 96.6 36 95V25Z"
        fill="#F0C86A"
      />
      <Path
        d="M43 25C43 23.3 41.6 22 40 22C38.3 22 37 23.3 37 25V95C37 96.6 38.3 98 40 98C41.6 98 43 96.6 43 95V25Z"
        fill="#E5B650"
      />
      <Path
        d="M50 25C50 23.3 48.6 22 47 22C45.3 22 44 23.3 44 25V95C44 96.6 45.3 98 47 98C48.6 98 50 96.6 50 95V25Z"
        fill="#F0C86A"
      />
      <Path
        d="M57 25C57 23.3 55.6 22 54 22C52.3 22 51 23.3 51 25V95C51 96.6 52.3 98 54 98C55.6 98 57 96.6 57 95V25Z"
        fill="#E5B650"
      />
      <Path
        d="M64 25C64 23.3 62.6 22 61 22C59.3 22 58 23.3 58 25V95C58 96.6 59.3 98 61 98C62.6 98 64 96.6 64 95V25Z"
        fill="#F0C86A"
      />
      <Path
        d="M71 25C71 23.3 69.6 22 68 22C66.3 22 65 23.3 65 25V95C65 96.6 66.3 98 68 98C69.6 98 71 96.6 71 95V25Z"
        fill="#E5B650"
      />
      <Path
        d="M78 25C78 23.3 76.6 22 75 22C73.3 22 72 23.3 72 25V95C72 96.6 73.3 98 75 98C76.6 98 78 96.6 78 95V25Z"
        fill="#F0C86A"
      />
      <Path
        d="M85 25C85 23.3 83.6 22 82 22C80.3 22 79 23.3 79 25V95C79 96.6 80.3 98 82 98C83.6 98 85 96.6 85 95V25Z"
        fill="#E5B650"
      />
      <Path
        d="M33 28V50"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#FBE3B0"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_248_1778">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgMacarrao;
