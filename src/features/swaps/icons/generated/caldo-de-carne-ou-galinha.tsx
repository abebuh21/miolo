import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgCaldoDeCarneOuGalinha = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_caldo-de-carne-ou-galinha)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#F3DFC1"
      />
      <Path
        d="M74.4001 36.8H45.6C40.7399 36.8 36.8 40.7399 36.8 45.6V74.4001C36.8 79.2602 40.7399 83.2001 45.6 83.2001H74.4001C79.2602 83.2001 83.2001 79.2602 83.2001 74.4001V45.6C83.2001 40.7399 79.2602 36.8 74.4001 36.8Z"
        fill="#E4B93F"
      />
      <Path d="M83.2001 53.6H36.8V66.4H83.2001V53.6Z" fill="#D96868" />
      <Path
        d="M44.8 44.8H55.2"
        strokeWidth={2.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#FCEA9B"
      />
      <Path
        d="M44.8 73.6H60"
        strokeWidth={2.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#FCEA9B"
      />
    </G>
    <Defs>
      <ClipPath id="clip_troca_caldo-de-carne-ou-galinha">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgCaldoDeCarneOuGalinha;
