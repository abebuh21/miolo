import { ESCONDIDO_DO_LEITOR } from '../hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgTapiocaSimples = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_245_1911)">
      <Path
        d="M105.6 0H14.4C6.4 0 0 6.4 0 14.4V105.6C0 113.5 6.4 120 14.4 120H105.6C113.5 120 120 113.5 120 105.6V14.4C120 6.4 113.5 0 105.6 0Z"
        fill="#E3EBD3"
      />
      <Path
        d="M109 56H91C88.2 56 86 58.2 86 61C86 63.7 88.2 66 91 66H109C111.7 66 114 63.7 114 61C114 58.2 111.7 56 109 56Z"
        fill="#6B3E26"
      />
      <Path
        d="M54 102C76.0 102 94 84.0 94 62C94 39.9 76.0 22 54 22C31.9 22 14 39.9 14 62C14 84.0 31.9 102 54 102Z"
        fill="#5C5046"
      />
      <Path
        d="M54 97C73.3 97 89 81.3 89 62C89 42.6 73.3 27 54 27C34.6 27 19 42.6 19 62C19 81.3 34.6 97 54 97Z"
        fill="#8A7E70"
      />
      <Path d="M20 66C20 44 36 32 54 32C72 32 88 44 88 66H20Z" fill="#FFFBF3" />
      <Path
        d="M20 66H88C88 69 86 71 83 71H25C22 71 20 69 20 66Z"
        fill="#F5D45A"
      />
      <Path d="M20 66C20 82 34 92 54 92C74 92 88 82 88 66H20Z" fill="#E9D9C0" />
      <Path
        d="M28 52L38 43"
        strokeWidth={3.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="white"
      />
      <Path
        d="M66 47.7C66.9 47.7 67.8 46.9 67.8 46C67.8 45.0 66.9 44.2 66 44.2C65.0 44.2 64.2 45.0 64.2 46C64.2 46.9 65.0 47.7 66 47.7Z"
        fill="#E9D9C0"
      />
      <Path
        d="M76 55.7C76.9 55.7 77.8 54.9 77.8 54C77.8 53.0 76.9 52.2 76 52.2C75.0 52.2 74.2 53.0 74.2 54C74.2 54.9 75.0 55.7 76 55.7Z"
        fill="#E9D9C0"
      />
      <Path
        d="M58 57.7C58.9 57.7 59.7 56.9 59.7 56C59.7 55.0 58.9 54.2 58 54.2C57.0 54.2 56.2 55.0 56.2 56C56.2 56.9 57.0 57.7 58 57.7Z"
        fill="#E9D9C0"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_245_1911">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgTapiocaSimples;
