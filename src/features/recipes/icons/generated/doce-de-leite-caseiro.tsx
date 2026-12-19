import { ESCONDIDO_DO_LEITOR } from '../hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgDoceDeLeiteCaseiro = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_247_2422)">
      <Path
        d="M105.6 0H14.4C6.4 0 0 6.4 0 14.4V105.6C0 113.5 6.4 120 14.4 120H105.6C113.5 120 120 113.5 120 105.6V14.4C120 6.4 113.5 0 105.6 0Z"
        fill="#E3EBD3"
      />
      <Path
        d="M30 44H90V84C90 94 82 100 72 100H48C38 100 30 94 30 84V44Z"
        fill="#FFFBF3"
      />
      <Path
        d="M32 52H88V84C88 92 80 98 72 98H48C40 98 32 92 32 84V52Z"
        fill="#B8763E"
      />
      <Path d="M32 52H88V58C74 64 46 64 32 58V52Z" fill="#9A5B3A" />
      <Path
        d="M83 28H37C34.2 28 32 30.2 32 33V37C32 39.7 34.2 42 37 42H83C85.7 42 88 39.7 88 37V33C88 30.2 85.7 28 83 28Z"
        fill="#C98B52"
      />
      <Path
        d="M89 38H31C29.3 38 28 39.3 28 41C28 42.6 29.3 44 31 44H89C90.6 44 92 42.6 92 41C92 39.3 90.6 38 89 38Z"
        fill="#A9703F"
      />
      <Path
        d="M38 66V86"
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#E3A56E"
      />
      <Path
        d="M66 78.2C67.2 78.2 68.2 77.2 68.2 76C68.2 74.7 67.2 73.8 66 73.8C64.7 73.8 63.8 74.7 63.8 76C63.8 77.2 64.7 78.2 66 78.2Z"
        fill="#D9A24E"
      />
      <Path
        d="M52 84.2C53.2 84.2 54.2 83.2 54.2 82C54.2 80.7 53.2 79.8 52 79.8C50.7 79.8 49.8 80.7 49.8 82C49.8 83.2 50.7 84.2 52 84.2Z"
        fill="#D9A24E"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_247_2422">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgDoceDeLeiteCaseiro;
