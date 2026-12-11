import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgParmesao = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_parmesao)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#F7D6CE"
      />
      <Path
        d="M24.8 82V62L91.2001 48.8V82H24.8Z"
        fill="#F6D45A"
        strokeWidth={4}
        strokeLinejoin="round"
        stroke="#F6D45A"
      />
      <Path
        d="M25 59.6452L91.2234 49L92 58.5L34.5745 69L25 59.6452Z"
        fill="#FCEA9B"
        strokeWidth={4}
        strokeLinejoin="round"
        stroke="#FCEA9B"
      />
      <Path
        d="M44.8 80C47.0092 80 48.8 78.2091 48.8 76C48.8 73.7909 47.0092 72 44.8 72C42.5909 72 40.8 73.7909 40.8 76C40.8 78.2091 42.5909 80 44.8 80Z"
        fill="#E4B93F"
      />
      <Path
        d="M68 74C70.8719 74 73.2 71.6719 73.2 68.8C73.2 65.9281 70.8719 63.6 68 63.6C65.1282 63.6 62.8 65.9281 62.8 68.8C62.8 71.6719 65.1282 74 68 74Z"
        fill="#E4B93F"
      />
      <Path
        d="M82.4 80.8C84.1673 80.8 85.6 79.3673 85.6 77.6C85.6 75.8327 84.1673 74.4 82.4 74.4C80.6326 74.4 79.2 75.8327 79.2 77.6C79.2 79.3673 80.6326 80.8 82.4 80.8Z"
        fill="#E4B93F"
      />
    </G>
    <Defs>
      <ClipPath id="clip_troca_parmesao">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgParmesao;
