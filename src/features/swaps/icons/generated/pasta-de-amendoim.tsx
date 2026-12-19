import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgPastaDeAmendoim = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_248_1692)">
      <Path
        d="M105.6 0H14.4C6.4 0 0 6.4 0 14.4V105.6C0 113.5 6.4 120 14.4 120H105.6C113.5 120 120 113.5 120 105.6V14.4C120 6.4 113.5 0 105.6 0Z"
        fill="#F3DFC1"
      />
      <Path
        d="M84 20H36C32.6 20 30 22.6 30 26V31C30 34.3 32.6 37 36 37H84C87.3 37 90 34.3 90 31V26C90 22.6 87.3 20 84 20Z"
        fill="#B84A47"
      />
      <Path
        d="M85 20H35C33.3 20 32 21.3 32 23C32 24.6 33.3 26 35 26H85C86.6 26 88 24.6 88 23C88 21.3 86.6 20 85 20Z"
        fill="#D96B66"
      />
      <Path
        d="M34 38H86V90C86 98 80 104 72 104H48C40 104 34 98 34 90V38Z"
        fill="#F3EAD6"
      />
      <Path
        d="M36 46H84V90C84 97 79 102 72 102H48C41 102 36 97 36 90V46Z"
        fill="#C98B52"
      />
      <Path d="M70 46H84V90C84 97 79 102 72 102H70V46Z" fill="#B8763E" />
      <Path
        d="M73 58H47C43.1 58 40 61.1 40 65V81C40 84.8 43.1 88 47 88H73C76.8 88 80 84.8 80 81V65C80 61.1 76.8 58 73 58Z"
        fill="#FBF3E0"
      />
      <Path
        d="M45.1 75.6C43.1 69.5 48.7 65.8 53.9 66.9C57.9 67.7 61.4 66.5 64.1 62.7C68.5 58.4 74.0 63.4 72.2 69.7C77.4 73.8 74.9 81.4 68.9 80.4C64.8 79.8 61.3 80.9 58.4 83.8C54.1 88.2 48.2 85.2 45.1 75.6Z"
        fill="#C98B52"
      />
      <Path
        d="M46.9 75.0C45.5 70.7 49.3 67.5 54.5 68.8C58.5 69.4 62.0 68.3 64.7 64.5C67.6 61.6 71.3 64.2 70.2 69.5C66.6 67.7 62.0 71.1 56.5 71.9C51.0 72.8 48.4 76.5 46.9 75.0Z"
        fill="#E3B067"
      />
      <Path
        d="M55.0 79.2C55.5 79.1 55.8 78.5 55.6 78.0C55.5 77.5 54.9 77.2 54.4 77.4C53.9 77.6 53.6 78.1 53.8 78.6C54.0 79.1 54.5 79.4 55.0 79.2Z"
        fill="#B8763E"
      />
      <Path
        d="M65.7 76.7C66.2 76.5 66.5 76.0 66.3 75.5C66.2 75.0 65.6 74.7 65.1 74.8C64.6 75.0 64.4 75.6 64.5 76.1C64.7 76.6 65.2 76.8 65.7 76.7Z"
        fill="#B8763E"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_248_1692">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgPastaDeAmendoim;
