import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgAmidoDeMilho = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_amido-de-milho)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#F3DFC1"
      />
      <Path
        d="M78.4001 30.4H41.6C38.9491 30.4 36.8 32.5491 36.8 35.2V88C36.8 90.651 38.9491 92.8 41.6 92.8H78.4001C81.051 92.8 83.2001 90.651 83.2001 88V35.2C83.2001 32.5491 81.051 30.4 78.4001 30.4Z"
        fill="#F6D45A"
      />
      <Path d="M83.2001 51.2H36.8V76H83.2001V51.2Z" fill="#FFFBF3" />
      <Path
        d="M60 70.4C52.5333 69.3333 48.2666 65.0666 47.2 57.6C54.6666 58.1333 58.9333 62.4 60 70.4Z"
        fill="#91AE6E"
      />
      <Path
        d="M60 70.4C67.4667 69.3333 71.7333 65.0666 72.8 57.6C65.3333 58.1333 61.0667 62.4 60 70.4Z"
        fill="#689D4B"
      />
      <Path
        d="M60 77.6C62.2091 77.6 64 75.8091 64 73.6C64 71.3908 62.2091 69.6 60 69.6C57.7909 69.6 56 71.3908 56 73.6C56 75.8091 57.7909 77.6 60 77.6Z"
        fill="#E4B93F"
      />
    </G>
    <Defs>
      <ClipPath id="clip_troca_amido-de-milho">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgAmidoDeMilho;
