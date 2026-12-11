import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgAcucarMascavo = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_acucar-mascavo)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#E3EBD3"
      />
      <Path
        d="M28 67.2C49.3333 41.0666 70.6667 41.0666 92 67.2H28Z"
        fill="#B07A45"
      />
      <Path
        d="M24.8 65.6H95.2001C93.0667 83.7333 81.3334 93.3333 60 94.4C38.6667 93.3333 26.9334 83.7333 24.8 65.6Z"
        fill="#FFFBF3"
      />
      <Path
        d="M48 52.8C48.8837 52.8 49.6 52.0836 49.6 51.2C49.6 50.3163 48.8837 49.6 48 49.6C47.1164 49.6 46.4 50.3163 46.4 51.2C46.4 52.0836 47.1164 52.8 48 52.8Z"
        fill="#D9A06A"
      />
      <Path
        d="M64 48C64.8837 48 65.6 47.2837 65.6 46.4C65.6 45.5164 64.8837 44.8 64 44.8C63.1164 44.8 62.4 45.5164 62.4 46.4C62.4 47.2837 63.1164 48 64 48Z"
        fill="#D9A06A"
      />
      <Path
        d="M70.4 58.4C71.2837 58.4 72 57.6836 72 56.8C72 55.9163 71.2837 55.2 70.4 55.2C69.5164 55.2 68.8 55.9163 68.8 56.8C68.8 57.6836 69.5164 58.4 70.4 58.4Z"
        fill="#D9A06A"
      />
    </G>
    <Defs>
      <ClipPath id="clip_troca_acucar-mascavo">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgAcucarMascavo;
