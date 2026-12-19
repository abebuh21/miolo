import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgAtumEmLata = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_248_1949)">
      <Path
        d="M105.6 0H14.4C6.4 0 0 6.4 0 14.4V105.6C0 113.5 6.4 120 14.4 120H105.6C113.5 120 120 113.5 120 105.6V14.4C120 6.4 113.5 0 105.6 0Z"
        fill="#F7D6CE"
      />
      <Path
        d="M20 44H100V86C100 94 92 98 84 98H36C28 98 20 94 20 86V44Z"
        fill="#CFC6B8"
      />
      <Path d="M100 56H20V82H100V56Z" fill="#D96B66" />
      <Path
        d="M60 53C82.0 53 100 48.9 100 44C100 39.0 82.0 35 60 35C37.9 35 20 39.0 20 44C20 48.9 37.9 53 60 53Z"
        fill="#A89E8E"
      />
      <Path
        d="M60 51.4C79.3 51.4 95 48.5 95 45.0C95 41.4 79.3 38.6 60 38.6C40.6 38.6 25 41.4 25 45.0C25 48.5 40.6 51.4 60 51.4Z"
        fill="#E3856F"
      />
      <Path
        d="M34 45.9C44 41.9 56 43.9 66 45.9"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#F3A99A"
      />
      <Path d="M38 69C46 62 60 62 68 69C60 76 46 76 38 69Z" fill="#FFFBF3" />
      <Path d="M68 69L78 62V76L68 69Z" fill="#FFFBF3" />
      <Path
        d="M46 69.5C46.8 69.5 47.6 68.8 47.6 67.9C47.6 67.1 46.8 66.3 46 66.3C45.1 66.3 44.4 67.1 44.4 67.9C44.4 68.8 45.1 69.5 46 69.5Z"
        fill="#D96B66"
      />
      <Path
        d="M26 58V90"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#E9E4DA"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_248_1949">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgAtumEmLata;
