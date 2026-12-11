import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgChocolate = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_chocolate)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#F7D6CE"
      />
      <Path
        d="M85.6 30.4H34.4C30.8654 30.4 28 33.2654 28 36.8V80C28 83.5346 30.8654 86.4 34.4 86.4H85.6C89.1346 86.4 92 83.5346 92 80V36.8C92 33.2654 89.1346 30.4 85.6 30.4Z"
        fill="#6B3E2A"
      />
      <Path
        d="M44 33.6V64"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#4A2C1F"
      />
      <Path
        d="M60 33.6V64"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#4A2C1F"
      />
      <Path
        d="M76 33.6V64"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#4A2C1F"
      />
      <Path
        d="M31.2 48.8H88.7999"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#4A2C1F"
      />
      <Path
        d="M28 67.2H92V80C92 84.2666 89.8667 86.4 85.6 86.4H34.4C30.1333 86.4 28 84.2666 28 80V67.2Z"
        fill="#D96868"
      />
      <Path
        d="M38.3999 36.8V44"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#9A6247"
      />
    </G>
    <Defs>
      <ClipPath id="clip_troca_chocolate">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgChocolate;
