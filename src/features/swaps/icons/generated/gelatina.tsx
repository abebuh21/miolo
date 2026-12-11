import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgGelatina = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_gelatina)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#E3EBD3"
      />
      <Path
        d="M60 94.4C80.324 94.4 96.7999 91.8927 96.7999 88.8C96.7999 85.7072 80.324 83.2 60 83.2C39.6759 83.2 23.2 85.7072 23.2 88.8C23.2 91.8927 39.6759 94.4 60 94.4Z"
        fill="#FFFBF3"
      />
      <Path
        d="M38.4 53.6H81.6L90.4 85.6C70.1333 92 49.8666 92 29.6 85.6L38.4 53.6Z"
        fill="#D96868"
      />
      <Path
        d="M60 59.6C71.9294 59.6 81.6 56.9137 81.6 53.6C81.6 50.2863 71.9294 47.6 60 47.6C48.0707 47.6 38.4 50.2863 38.4 53.6C38.4 56.9137 48.0707 59.6 60 59.6Z"
        fill="#E88B8B"
      />
      <Path
        d="M40 64C41.6 72 42.9333 77.8667 44 81.6"
        strokeWidth={2.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#FFFBF3"
      />
    </G>
    <Defs>
      <ClipPath id="clip_troca_gelatina">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgGelatina;
