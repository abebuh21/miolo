import { ESCONDIDO_DO_LEITOR } from '../hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgBroaDeMilho = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_32_311)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#F7D6CE"
      />
      <Path
        d="M60 92.8C81.6496 92.8 99.2 80.9803 99.2 66.4C99.2 51.8197 81.6496 40 60 40C38.3504 40 20.8 51.8197 20.8 66.4C20.8 80.9803 38.3504 92.8 60 92.8Z"
        fill="#C8872E"
      />
      <Path
        d="M60 88C80.7659 88 97.6 77.2548 97.6 64C97.6 50.7452 80.7659 40 60 40C39.2341 40 22.4 50.7452 22.4 64C22.4 77.2548 39.2341 88 60 88Z"
        fill="#D9A45B"
      />
      <Path
        d="M36.8 56L44.8 52M60 49.6L66.4 46.4M78.4 56.8L70.4 53.6M48 70.4L53.6 72.8M72 72L66.4 74.4"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#FAF2E4"
      />
      <Path
        d="M43.2 66C44.3046 66 45.2 65.1046 45.2 64C45.2 62.8954 44.3046 62 43.2 62C42.0954 62 41.2 62.8954 41.2 64C41.2 65.1046 42.0954 66 43.2 66Z"
        fill="#F6D45A"
      />
      <Path
        d="M60.8 62.8C61.9046 62.8 62.8 61.9046 62.8 60.8C62.8 59.6955 61.9046 58.8 60.8 58.8C59.6954 58.8 58.8 59.6955 58.8 60.8C58.8 61.9046 59.6954 62.8 60.8 62.8Z"
        fill="#F6D45A"
      />
      <Path
        d="M76 68.4C77.1046 68.4 78 67.5046 78 66.4C78 65.2955 77.1046 64.4 76 64.4C74.8954 64.4 74 65.2955 74 66.4C74 67.5046 74.8954 68.4 76 68.4Z"
        fill="#F6D45A"
      />
      <Path
        d="M56 75.6C57.1046 75.6 58 74.7045 58 73.6C58 72.4954 57.1046 71.6 56 71.6C54.8954 71.6 54 72.4954 54 73.6C54 74.7045 54.8954 75.6 56 75.6Z"
        fill="#F6D45A"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_32_311">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgBroaDeMilho;
