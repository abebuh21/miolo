import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgPaprica = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_248_2013)">
      <Path
        d="M105.6 0H14.4C6.4 0 0 6.4 0 14.4V105.6C0 113.5 6.4 120 14.4 120H105.6C113.5 120 120 113.5 120 105.6V14.4C120 6.4 113.5 0 105.6 0Z"
        fill="#F3DFC1"
      />
      <Path d="M22 56H98C98 80 82 96 60 96C38 96 22 80 22 56Z" fill="#C98B52" />
      <Path
        d="M60 65C80.9 65 98 60.9 98 56C98 51.0 80.9 47 60 47C39.0 47 22 51.0 22 56C22 60.9 39.0 65 60 65Z"
        fill="#A9703F"
      />
      <Path
        d="M26 55.9C30 39.9 44 33.9 60 37.9C76 33.9 90 39.9 94 55.9C82 61.9 38 61.9 26 55.9Z"
        fill="#D9622B"
      />
      <Path
        d="M34 52.0C40 44.0 52 42.0 60 44.0C72 42.0 84 46.0 88 54.0C78 56.0 44 56.0 34 52.0Z"
        fill="#E88040"
      />
      <Path
        d="M35 71L39 83"
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#E3A56E"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_248_2013">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgPaprica;
