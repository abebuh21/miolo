import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgFermentoFresco = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_fermento-fresco)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#F7D6CE"
      />
      <Path
        d="M30.3999 60H78.3999V84H30.3999V60Z"
        fill="#E8D5A8"
        strokeWidth={4}
        strokeLinejoin="round"
        stroke="#E8D5A8"
      />
      <Path
        d="M30.3999 60L44.7999 45.6H92.7999L78.3999 60H30.3999Z"
        fill="#F3E6C2"
        strokeWidth={4}
        strokeLinejoin="round"
        stroke="#F3E6C2"
      />
      <Path
        d="M78.3999 60L92.7999 45.6V69.6L78.3999 84V60Z"
        fill="#D4BE88"
        strokeWidth={4}
        strokeLinejoin="round"
        stroke="#D4BE88"
      />
      <Path opacity={0.95} d="M67.2 58.4H52V85.6H67.2V58.4Z" fill="#D96868" />
    </G>
    <Defs>
      <ClipPath id="clip_troca_fermento-fresco">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgFermentoFresco;
