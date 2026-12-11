import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgGotasDeChocolate = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_gotas-de-chocolate)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#F3DFC1"
      />
      <Path
        d="M39.2971 67.6139C40.3875 65.3492 43.6127 65.3492 44.7031 67.6139L50.329 79.2986C51.288 81.2903 49.8366 83.6 47.626 83.6H36.3742C34.1635 83.6 32.7122 81.2903 33.6712 79.2986L39.2971 67.6139Z"
        fill="#6B3E2A"
        strokeWidth={4}
        strokeLinejoin="round"
        stroke="#6B3E2A"
      />
      <Path
        d="M38.7999 72.4L36.3999 78"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#9A6247"
      />
      <Path
        d="M75.2971 67.6139C76.3875 65.3492 79.6127 65.3492 80.7031 67.6139L86.329 79.2986C87.288 81.2903 85.8366 83.6 83.626 83.6H72.3742C70.1635 83.6 68.7122 81.2903 69.6712 79.2986L75.2971 67.6139Z"
        fill="#6B3E2A"
        strokeWidth={4}
        strokeLinejoin="round"
        stroke="#6B3E2A"
      />
      <Path
        d="M74.7999 72.4L72.3999 78"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#9A6247"
      />
      <Path
        d="M57.2971 39.6139C58.3875 37.3492 61.6127 37.3492 62.7031 39.6139L68.329 51.2986C69.288 53.2903 67.8366 55.6 65.626 55.6H54.3742C52.1635 55.6 50.7122 53.2903 51.6712 51.2986L57.2971 39.6139Z"
        fill="#6B3E2A"
        strokeWidth={4}
        strokeLinejoin="round"
        stroke="#6B3E2A"
      />
      <Path
        d="M56.7999 44.4L54.3999 50"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#9A6247"
      />
    </G>
    <Defs>
      <ClipPath id="clip_troca_gotas-de-chocolate">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgGotasDeChocolate;
