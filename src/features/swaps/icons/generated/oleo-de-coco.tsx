import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgOleoDeCoco = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip0_248_2068)">
      <Path
        d="M105.6 0H14.4C6.4 0 0 6.4 0 14.4V105.6C0 113.5 6.4 120 14.4 120H105.6C113.5 120 120 113.5 120 105.6V14.4C120 6.4 113.5 0 105.6 0Z"
        fill="#E3EBD3"
      />
      <Path
        d="M30 46H90V84C90 94 82 100 72 100H48C38 100 30 94 30 84V46Z"
        fill="#FFFBF3"
      />
      <Path
        d="M32 52H88V84C88 92 80 98 72 98H48C40 98 32 92 32 84V52Z"
        fill="#FBF3E0"
      />
      <Path
        d="M86 30H34C30.6 30 28 32.6 28 36V40C28 43.3 30.6 46 34 46H86C89.3 46 92 43.3 92 40V36C92 32.6 89.3 30 86 30Z"
        fill="#6B3E26"
      />
      <Path
        d="M93 42H27C25.3 42 24 43.3 24 45C24 46.6 25.3 48 27 48H93C94.6 48 96 46.6 96 45C96 43.3 94.6 42 93 42Z"
        fill="#8A5A3A"
      />
      <Path
        d="M60 88C66.6 88 72 82.6 72 76C72 69.3 66.6 64 60 64C53.3 64 48 69.3 48 76C48 82.6 53.3 88 60 88Z"
        fill="#8A5A3A"
      />
      <Path
        d="M60 85.4C65.1 85.4 69.4 81.1 69.4 76.0C69.4 70.8 65.1 66.6 60 66.6C54.8 66.6 50.6 70.8 50.6 76.0C50.6 81.1 54.8 85.4 60 85.4Z"
        fill="#FFFBF3"
      />
      <Path
        d="M60 79.4C61.8 79.4 63.4 77.8 63.4 76.0C63.4 74.1 61.8 72.6 60 72.6C58.1 72.6 56.6 74.1 56.6 76.0C56.6 77.8 58.1 79.4 60 79.4Z"
        fill="#E9D9C0"
      />
      <Path
        d="M38 52V88"
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#FFFBF3"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_248_2068">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgOleoDeCoco;
