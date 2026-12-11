import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgAveia = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_aveia)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#F7D6CE"
      />
      <Path
        d="M32 65.6C37.3333 50.6667 46.6667 43.4667 60 44C73.3333 43.4667 82.6667 50.6667 88 65.6H32Z"
        fill="#E8C48A"
      />
      <Path
        d="M24.8 64H95.2001C92.5334 84.8 80.8 95.4667 60 96C39.2 95.4667 27.4667 84.8 24.8 64Z"
        fill="#91AE6E"
      />
      <Path
        d="M48.8208 58.2552C51.5195 57.273 53.3397 55.467 52.8864 54.2214C52.433 52.9759 49.8778 52.7624 47.1791 53.7447C44.4804 54.7269 42.6602 56.5329 43.1136 57.7785C43.5669 59.024 46.1221 59.2375 48.8208 58.2552Z"
        fill="#FFFBF3"
      />
      <Path
        d="M63.3789 53.5182C66.1529 54.2615 68.6798 53.8261 69.0229 52.5458C69.3659 51.2655 67.3952 49.625 64.6212 48.8817C61.8472 48.1385 59.3203 48.5738 58.9772 49.8541C58.6342 51.1344 60.6048 52.7749 63.3789 53.5182Z"
        fill="#FFFBF3"
      />
      <Path
        d="M76.4167 61.5635C79.2449 61.0648 81.3511 59.6023 81.1209 58.297C80.8907 56.9916 78.4114 56.3377 75.5832 56.8364C72.7549 57.3351 70.6487 58.7976 70.8789 60.1029C71.1091 61.4083 73.5884 62.0622 76.4167 61.5635Z"
        fill="#FFFBF3"
      />
    </G>
    <Defs>
      <ClipPath id="clip_troca_aveia">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgAveia;
