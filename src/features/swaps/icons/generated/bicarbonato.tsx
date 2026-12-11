import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgBicarbonato = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_bicarbonato)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#F7D6CE"
      />
      <Path
        d="M79.9999 38.4H40C37.349 38.4 35.2 40.5491 35.2 43.2V87.2C35.2 89.851 37.349 92 40 92H79.9999C82.6509 92 84.7999 89.851 84.7999 87.2V43.2C84.7999 40.5491 82.6509 38.4 79.9999 38.4Z"
        fill="#689D4B"
      />
      <Path d="M84.7999 55.2H35.2V77.6H84.7999V55.2Z" fill="#FFFBF3" />
      <Path
        d="M59.9999 72C63.0927 72 65.5999 69.4928 65.5999 66.4C65.5999 63.3073 63.0927 60.8 59.9999 60.8C56.9071 60.8 54.3999 63.3073 54.3999 66.4C54.3999 69.4928 56.9071 72 59.9999 72Z"
        fill="#689D4B"
      />
      <Path
        d="M44.8 47.2H75.2"
        strokeWidth={2.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#FFFBF3"
      />
    </G>
    <Defs>
      <ClipPath id="clip_troca_bicarbonato">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgBicarbonato;
