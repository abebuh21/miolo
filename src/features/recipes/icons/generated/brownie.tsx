import { ESCONDIDO_DO_LEITOR } from '../hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgBrownie = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_32_556)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#F7D6CE"
      />
      <Path
        d="M26.4 51.2H78.4V85.6H26.4V51.2Z"
        fill="#5A3322"
        strokeWidth={4}
        strokeLinejoin="round"
        stroke="#5A3322"
      />
      <Path
        d="M26.4 51.2L40 37.6H92L78.4 51.2H26.4Z"
        fill="#8A5A3C"
        strokeWidth={4}
        strokeLinejoin="round"
        stroke="#8A5A3C"
      />
      <Path
        d="M78.4 51.2L92 37.6V72L78.4 85.6V51.2Z"
        fill="#4A2C1F"
        strokeWidth={4}
        strokeLinejoin="round"
        stroke="#4A2C1F"
      />
      <Path
        d="M52 46.4C53.7674 46.4 55.2 44.9673 55.2 43.2C55.2 41.4327 53.7674 40 52 40C50.2327 40 48.8 41.4327 48.8 43.2C48.8 44.9673 50.2327 46.4 52 46.4Z"
        fill="#C98B52"
      />
      <Path
        d="M70.4 43.2C72.1673 43.2 73.6 41.7674 73.6 40C73.6 38.2327 72.1673 36.8 70.4 36.8C68.6326 36.8 67.2 38.2327 67.2 40C67.2 41.7674 68.6326 43.2 70.4 43.2Z"
        fill="#C98B52"
      />
      <Path
        d="M84 45.2C85.5463 45.2 86.8 43.9464 86.8 42.4C86.8 40.8536 85.5463 39.6 84 39.6C82.4536 39.6 81.2 40.8536 81.2 42.4C81.2 43.9464 82.4536 45.2 84 45.2Z"
        fill="#C98B52"
      />
      <Path
        d="M41.6 47.2L60 44.8"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#B88650"
      />
      <Path
        d="M38.4 67.2V76"
        strokeWidth={2.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#7A4A32"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_32_556">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgBrownie;
