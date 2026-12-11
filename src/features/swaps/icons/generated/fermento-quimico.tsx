import { ESCONDIDO_DO_LEITOR } from '@/features/recipes/icons/hidden-from-reader';
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgFermentoQuimico = (props: SvgProps) => (
  <Svg
    width={120}
    height={120}
    viewBox="0 0 120 120"
    fill="none"
    {...ESCONDIDO_DO_LEITOR}
    {...props}
  >
    <G clipPath="url(#clip_troca_fermento-quimico)">
      <Path
        d="M105.6 0H14.4C6.4471 0 0 6.4471 0 14.4V105.6C0 113.553 6.4471 120 14.4 120H105.6C113.553 120 120 113.553 120 105.6V14.4C120 6.4471 113.553 0 105.6 0Z"
        fill="#E3EBD3"
      />
      <Path
        d="M74.3999 40H45.5999C41.6235 40 38.3999 43.2235 38.3999 47.2V84C38.3999 87.9765 41.6235 91.2 45.5999 91.2H74.3999C78.3764 91.2 81.5999 87.9765 81.5999 84V47.2C81.5999 43.2235 78.3764 40 74.3999 40Z"
        fill="#D96868"
      />
      <Path
        d="M75.2001 32H44.8C42.5909 32 40.8 33.7909 40.8 36V38.4C40.8 40.6091 42.5909 42.4 44.8 42.4H75.2001C77.4092 42.4 79.2001 40.6091 79.2001 38.4V36C79.2001 33.7909 77.4092 32 75.2001 32Z"
        fill="#F7D6CE"
      />
      <Path d="M81.5999 56H38.3999V76.8H81.5999V56Z" fill="#FFFBF3" />
      <Path
        d="M49.6 69.2C51.1464 69.2 52.4 67.9464 52.4 66.4C52.4 64.8536 51.1464 63.6 49.6 63.6C48.0537 63.6 46.8 64.8536 46.8 66.4C46.8 67.9464 48.0537 69.2 49.6 69.2Z"
        fill="#D96868"
      />
      <Path
        d="M60 66.8C61.5463 66.8 62.8 65.5463 62.8 64C62.8 62.4536 61.5463 61.2 60 61.2C58.4536 61.2 57.2 62.4536 57.2 64C57.2 65.5463 58.4536 66.8 60 66.8Z"
        fill="#D96868"
      />
      <Path
        d="M70.4001 70C71.9465 70 73.2001 68.7464 73.2001 67.2C73.2001 65.6536 71.9465 64.4 70.4001 64.4C68.8537 64.4 67.6001 65.6536 67.6001 67.2C67.6001 68.7464 68.8537 70 70.4001 70Z"
        fill="#D96868"
      />
    </G>
    <Defs>
      <ClipPath id="clip_troca_fermento-quimico">
        <Rect width={120} height={120} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgFermentoQuimico;
