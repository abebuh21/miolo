import { ESCONDIDO_DO_LEITOR } from '../hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgMolhoDeTomateCaseiro = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_245_1866)">
      <Path
        d="M105.6 0H14.4C6.4 0 0 6.4 0 14.4V105.6C0 113.5 6.4 120 14.4 120H105.6C113.5 120 120 113.5 120 105.6V14.4C120 6.4 113.5 0 105.6 0Z"
        fill="#F3DFC1"
      />
      <Path
        d="M83 24H37C34.2 24 32 26.2 32 29V33C32 35.7 34.2 38 37 38H83C85.7 38 88 35.7 88 33V29C88 26.2 85.7 24 83 24Z"
        fill="#CFC6B8"
      />
      <Path
        d="M89 34H31C29.3 34 28 35.3 28 37C28 38.6 29.3 40 31 40H89C90.6 40 92 38.6 92 37C92 35.3 90.6 34 89 34Z"
        fill="#A89E8E"
      />
      <Path
        d="M30 44H90V84C90 94 82 100 72 100H48C38 100 30 94 30 84V44Z"
        fill="#FFFBF3"
      />
      <Path
        d="M32 54H88V84C88 92 80 98 72 98H48C40 98 32 92 32 84V54Z"
        fill="#D96B66"
      />
      <Path d="M32 54H88V60C74 66 46 66 32 60V54Z" fill="#B84A47" />
      <Path
        d="M59.5 59C69.5 64.5 69.5 75.5 59.5 81C49.5 75.5 49.5 64.5 59.5 59Z"
        fill="#8FAE6F"
      />
      <Path
        d="M60 62V78"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#6E8F52"
      />
      <Path
        d="M38 52V86"
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="white"
      />
      <Path
        d="M72 78.4C73.3 78.4 74.4 77.3 74.4 76.0C74.4 74.6 73.3 73.6 72 73.6C70.6 73.6 69.6 74.6 69.6 76.0C69.6 77.3 70.6 78.4 72 78.4Z"
        fill="#E88C87"
      />
      <Path
        d="M50 84.4C51.3 84.4 52.4 83.3 52.4 82.0C52.4 80.6 51.3 79.6 50 79.6C48.6 79.6 47.6 80.6 47.6 82.0C47.6 83.3 48.6 84.4 50 84.4Z"
        fill="#E88C87"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_245_1866">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgMolhoDeTomateCaseiro;
