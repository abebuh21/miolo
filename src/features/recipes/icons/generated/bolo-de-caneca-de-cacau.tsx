import { ESCONDIDO_DO_LEITOR } from '../hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgBoloDeCanecaDeCacau = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_245_2110)">
      <Path
        d="M105.6 0H14.4C6.4 0 0 6.4 0 14.4V105.6C0 113.5 6.4 120 14.4 120H105.6C113.5 120 120 113.5 120 105.6V14.4C120 6.4 113.5 0 105.6 0Z"
        fill="#F3DFC1"
      />
      <Path
        d="M26 44H86V84C86 94 78 102 68 102H44C34 102 26 94 26 84V44Z"
        fill="#D96B66"
      />
      <Path
        d="M86 54H94C102 54 102 74 94 74H86"
        strokeWidth={7}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#D96B66"
      />
      <Path d="M26 44H86V52H26V44Z" fill="#B84A47" />
      <Path
        d="M28.1 44C26.1 28.4 42.0 21.5 55.9 23.2C71.8 21.5 85.7 30.1 83.8 44H28.1Z"
        fill="#6B3E26"
      />
      <Path
        d="M34 39.2C34 30.4 42.5 25.2 51 26.0C44.2 30.4 42.5 35.7 44.2 41L34 39.2Z"
        fill="#8A5A3A"
      />
      <Path
        d="M62 34C63.1 34 64 33.1 64 32C64 30.8 63.1 30 62 30C60.8 30 60 30.8 60 32C60 33.1 60.8 34 62 34Z"
        fill="#C98B52"
      />
      <Path
        d="M72 40C73.1 40 74 39.1 74 38C74 36.8 73.1 36 72 36C70.8 36 70 36.8 70 38C70 39.1 70.8 40 72 40Z"
        fill="#C98B52"
      />
      <Path
        d="M34 60V86"
        strokeWidth={3.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#E88C87"
      />
      <Path
        d="M54 18C50.5 14.4 57.4 11.5 54 8"
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#E9D9C0"
      />
      <Path
        d="M63 19C59.5 15.0 66.4 11.9 63 8"
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#E9D9C0"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_245_2110">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgBoloDeCanecaDeCacau;
