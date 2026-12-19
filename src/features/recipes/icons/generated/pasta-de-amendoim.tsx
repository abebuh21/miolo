import { ESCONDIDO_DO_LEITOR } from '../hidden-from-reader';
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
    <G clipPath="url(#clip0_247_2650)">
      <Path
        d="M105.6 0H14.4C6.4 0 0 6.4 0 14.4V105.6C0 113.5 6.4 120 14.4 120H105.6C113.5 120 120 113.5 120 105.6V14.4C120 6.4 113.5 0 105.6 0Z"
        fill="#F3DFC1"
      />
      <Path
        d="M30 46H90V86C90 96 82 102 72 102H48C38 102 30 96 30 86V46Z"
        fill="#FFFBF3"
      />
      <Path
        d="M32 54H88V86C88 94 80 100 72 100H48C40 100 32 94 32 86V54Z"
        fill="#C98B52"
      />
      <Path d="M32 54H88V60C74 66 46 66 32 60V54Z" fill="#A9703F" />
      <Path
        d="M84 32H36C32.6 32 30 34.6 30 38V42C30 45.3 32.6 48 36 48H84C87.3 48 90 45.3 90 42V38C90 34.6 87.3 32 84 32Z"
        fill="#D96B66"
      />
      <Path
        d="M91 42H29C27.3 42 26 43.3 26 45C26 46.6 27.3 48 29 48H91C92.6 48 94 46.6 94 45C94 43.3 92.6 42 91 42Z"
        fill="#B84A47"
      />
      <Path
        d="M72 68H48C44.6 68 42 70.6 42 74V84C42 87.3 44.6 90 48 90H72C75.3 90 78 87.3 78 84V74C78 70.6 75.3 68 72 68Z"
        fill="#FFFBF3"
      />
      <Path
        d="M54 86C56.7 86 59 82.8 59 79C59 75.1 56.7 72 54 72C51.2 72 49 75.1 49 79C49 82.8 51.2 86 54 86Z"
        fill="#E3B067"
      />
      <Path
        d="M66 86C68.7 86 71 82.8 71 79C71 75.1 68.7 72 66 72C63.2 72 61 75.1 61 79C61 82.8 63.2 86 66 86Z"
        fill="#E3B067"
      />
      <Path
        d="M54 74V84M66 74V84"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#C98B52"
      />
      <Path
        d="M38 67V88"
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#E3B067"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_247_2650">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgPastaDeAmendoim;
