import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgLimao = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_limao)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#F7D6CE"
      />
      <G>
        <Path
          d="M27.1006 77.8329C20.472 41.8989 81.3396 22.1218 97.0984 55.0892C103.727 91.0232 42.8594 110.8 27.1006 77.8329Z"
          fill="#F6D45A"
        />
        <Path
          d="M27.6487 82.9601C29.5396 82.3457 30.5745 80.3148 29.9601 78.4239C29.3457 76.5329 27.3147 75.4981 25.4238 76.1125C23.5329 76.7269 22.4981 78.7579 23.1125 80.6488C23.7269 82.5397 25.7578 83.5745 27.6487 82.9601Z"
          fill="#F6D45A"
        />
        <Path
          d="M100.649 57.9602C102.54 57.3458 103.574 55.3149 102.96 53.424C102.346 51.5331 100.315 50.4982 98.4237 51.1126C96.5328 51.727 95.4979 53.758 96.1123 55.6489C96.7267 57.5398 98.7577 58.5746 100.649 57.9602Z"
          fill="#F6D45A"
        />
        <Path
          d="M38.2211 62.8705C45.5255 56.0109 53.0644 51.5987 60.8377 49.6338"
          strokeWidth={3.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#FCEA9B"
        />
      </G>
      <Path
        d="M53 41.7471C58 27.033 73 25.0711 80 28.9949C76 39.7852 63 43.709 53 41.7471Z"
        fill="#91AE6E"
      />
    </G>
    <Defs>
      <ClipPath id="clip_troca_limao">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgLimao;
