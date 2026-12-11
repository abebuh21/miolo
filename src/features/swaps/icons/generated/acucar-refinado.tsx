import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgAcucarRefinado = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_acucar-refinado)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#F7D6CE"
      />
      <Path
        d="M42 52.8L55.224 60.4L42 68L28.776 60.4L42 52.8Z"
        fill="#FFFBF3"
        strokeWidth={4}
        strokeLinejoin="round"
        stroke="#FFFBF3"
      />
      <Path
        d="M28.776 60.4L42 68V83.2L28.776 75.6V60.4Z"
        fill="#E9D9C0"
        strokeWidth={4}
        strokeLinejoin="round"
        stroke="#E9D9C0"
      />
      <Path
        d="M55.224 60.4L42 68V83.2L55.224 75.6V60.4Z"
        fill="#D9C9AE"
        strokeWidth={4}
        strokeLinejoin="round"
        stroke="#D9C9AE"
      />
      <Path
        d="M78 52.8L91.224 60.4L78 68L64.776 60.4L78 52.8Z"
        fill="#FFFBF3"
        strokeWidth={4}
        strokeLinejoin="round"
        stroke="#FFFBF3"
      />
      <Path
        d="M64.776 60.4L78 68V83.2L64.776 75.6V60.4Z"
        fill="#E9D9C0"
        strokeWidth={4}
        strokeLinejoin="round"
        stroke="#E9D9C0"
      />
      <Path
        d="M91.224 60.4L78 68V83.2L91.224 75.6V60.4Z"
        fill="#D9C9AE"
        strokeWidth={4}
        strokeLinejoin="round"
        stroke="#D9C9AE"
      />
      <Path
        d="M60 33.6L73.224 41.2L60 48.8L46.776 41.2L60 33.6Z"
        fill="#FFFBF3"
        strokeWidth={4}
        strokeLinejoin="round"
        stroke="#FFFBF3"
      />
      <Path
        d="M46.776 41.2L60 48.8V64L46.776 56.4V41.2Z"
        fill="#E9D9C0"
        strokeWidth={4}
        strokeLinejoin="round"
        stroke="#E9D9C0"
      />
      <Path
        d="M73.224 41.2L60 48.8V64L73.224 56.4V41.2Z"
        fill="#D9C9AE"
        strokeWidth={4}
        strokeLinejoin="round"
        stroke="#D9C9AE"
      />
    </G>
    <Defs>
      <ClipPath id="clip_troca_acucar-refinado">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgAcucarRefinado;
