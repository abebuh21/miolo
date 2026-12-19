import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgMolhoDeTomate = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_248_2001)">
      <Path
        d="M105.6 0H14.4C6.4 0 0 6.4 0 14.4V105.6C0 113.5 6.4 120 14.4 120H105.6C113.5 120 120 113.5 120 105.6V14.4C120 6.4 113.5 0 105.6 0Z"
        fill="#F7D6CE"
      />
      <Path
        d="M22 40H98V88C98 96 90 100 82 100H38C30 100 22 96 22 88V40Z"
        fill="#CFC6B8"
      />
      <Path
        d="M60 48C80.9 48 98 44.4 98 40C98 35.5 80.9 32 60 32C39.0 32 22 35.5 22 40C22 44.4 39.0 48 60 48Z"
        fill="#A89E8E"
      />
      <Path
        d="M60 46.5C78.2 46.5 93 44.0 93 40.9C93 37.9 78.2 35.3 60 35.3C41.7 35.3 27 37.9 27 40.9C27 44.0 41.7 46.5 60 46.5Z"
        fill="#E3856F"
      />
      <Path d="M98 54H22V84H98V54Z" fill="#D96B66" />
      <Path d="M98 54H22V58H98V54Z" fill="#B84A47" />
      <Path
        d="M60 81C66.0 81 71 76.0 71 70C71 63.9 66.0 59 60 59C53.9 59 49 63.9 49 70C49 76.0 53.9 81 60 81Z"
        fill="#FFFBF3"
      />
      <Path
        d="M60 78C64.4 78 68 74.4 68 70C68 65.5 64.4 62 60 62C55.5 62 52 65.5 52 70C52 74.4 55.5 78 60 78Z"
        fill="#E05A5E"
      />
      <Path
        d="M59 64.5L55 60L59 62.5L60 58L62 62L66 60L63 64L59 64.5Z"
        fill="#6E8F52"
      />
      <Path
        d="M28 58V90"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#E9E4DA"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_248_2001">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgMolhoDeTomate;
