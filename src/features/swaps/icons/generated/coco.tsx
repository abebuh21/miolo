import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgCoco = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_coco)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#F7D6CE"
      />
      <Path
        d="M24.8 56C24.8 65.3356 28.5086 74.2889 35.1099 80.8902C41.7112 87.4914 50.6644 91.2 60 91.2C69.3357 91.2 78.2889 87.4914 84.8902 80.8902C91.4915 74.2889 95.2001 65.3356 95.2001 56H24.8Z"
        fill="#8A5A3C"
      />
      <Path
        d="M60 65.6C79.4405 65.6 95.2001 61.302 95.2001 56C95.2001 50.6981 79.4405 46.4 60 46.4C40.5596 46.4 24.8 50.6981 24.8 56C24.8 61.302 40.5596 65.6 60 65.6Z"
        fill="#FFFBF3"
      />
      <Path
        d="M60 61.2C71.4875 61.2 80.7999 59.2301 80.7999 56.8C80.7999 54.37 71.4875 52.4 60 52.4C48.5124 52.4 39.2 54.37 39.2 56.8C39.2 59.2301 48.5124 61.2 60 61.2Z"
        fill="#E9D9C0"
      />
      <Path
        d="M38.3999 74.4C52.7999 81.8667 67.1999 81.8667 81.5999 74.4"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#6B3E2A"
      />
    </G>
    <Defs>
      <ClipPath id="clip_troca_coco">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgCoco;
