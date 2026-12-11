import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgManteiga = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_manteiga)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#F7D6CE"
      />
      <Path
        d="M31.2 58.4H85.6V86.4H31.2V58.4Z"
        fill="#F6D45A"
        strokeWidth={4}
        strokeLinejoin="round"
        stroke="#F6D45A"
      />
      <Path
        d="M31.2 58.4L45.6 44H100L85.6 58.4H31.2Z"
        fill="#FCEA9B"
        strokeWidth={4}
        strokeLinejoin="round"
        stroke="#FCEA9B"
      />
      <Path
        d="M85.6001 58.4L100 44V72L85.6001 86.4V58.4Z"
        fill="#E4B93F"
        strokeWidth={4}
        strokeLinejoin="round"
        stroke="#E4B93F"
      />
      <Path
        d="M43 50.8L52.6 46"
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="white"
      />
    </G>
    <Defs>
      <ClipPath id="clip_troca_manteiga">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgManteiga;
