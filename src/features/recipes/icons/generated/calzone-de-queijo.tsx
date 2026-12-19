import { ESCONDIDO_DO_LEITOR } from '../hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgCalzoneDeQueijo = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_247_1664)">
      <Path
        d="M105.6 0H14.4C6.4 0 0 6.4 0 14.4V105.6C0 113.5 6.4 120 14.4 120H105.6C113.5 120 120 113.5 120 105.6V14.4C120 6.4 113.5 0 105.6 0Z"
        fill="#F3DFC1"
      />
      <Path
        d="M60 95C86.5 95 108 92.7 108 90C108 87.2 86.5 85 60 85C33.4 85 12 87.2 12 90C12 92.7 33.4 95 60 95Z"
        fill="#E3C9A8"
      />
      <Path
        d="M14 84C14 52 34 32 60 32C86 32 106 52 106 84H14Z"
        fill="#B8763E"
      />
      <Path
        d="M17 82C17 54 34 33.5 58 32.5C80 31.5 98 44 102 66C102 76 98 80 94 82C70 86 43 86 17 82Z"
        fill="#E0A04C"
      />
      <Path
        d="M17 82C17 56 29.6 40 46 35C38.7 46 35.1 62 36.9 83C29.6 83 22.4 83 17 82Z"
        fill="#EDB866"
      />
      <Path
        d="M47 59L57 69M61 53L71 65"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#B8763E"
      />
      <Path
        d="M93 78C101 80 105 90 99 96C95 100 89 96 91 90C89 86 87 82 93 78Z"
        fill="#F8DD7A"
      />
      <Path d="M93 84C95 88 93 92 91 90L93 84Z" fill="#E8B93E" />
      <Path
        d="M19.2 26.9C24.6 27.0 29.1 32.4 28.2 37.6C22.9 37.5 18.4 32.1 19.2 26.9Z"
        fill="#8FAE6F"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_247_1664">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgCalzoneDeQueijo;
