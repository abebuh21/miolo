import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgFermentoSeco = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_fermento-seco)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#E3EBD3"
      />
      <Path
        d="M38 32.8L43.2 36.8L48.4 32.8L53.6 36.8L58.8 32.8L64 36.8L69.2 32.8L74.4 36.8L79.6 32.8H82V89.6H79.6L74.4 85.6L69.2 89.6L64 85.6L58.8 89.6L53.6 85.6L48.4 89.6L43.2 85.6L38 89.6V32.8Z"
        fill="#D96868"
        strokeWidth={4}
        strokeLinejoin="round"
        stroke="#D96868"
      />
      <Path
        d="M72.7999 51.2H47.1999C44.5489 51.2 42.3999 53.349 42.3999 56V72C42.3999 74.6509 44.5489 76.8 47.1999 76.8H72.7999C75.4509 76.8 77.5999 74.6509 77.5999 72V56C77.5999 53.349 75.4509 51.2 72.7999 51.2Z"
        fill="#FFFBF3"
      />
      <Path
        d="M60 70C63.3137 70 66 67.3137 66 64C66 60.6863 63.3137 58 60 58C56.6863 58 54 60.6863 54 64C54 67.3137 56.6863 70 60 70Z"
        fill="#F6D45A"
      />
    </G>
    <Defs>
      <ClipPath id="clip_troca_fermento-seco">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgFermentoSeco;
