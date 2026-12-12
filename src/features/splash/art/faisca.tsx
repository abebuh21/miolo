import Svg, { Path } from 'react-native-svg';

/** Estrela de quatro pontas, com a mesma folga do quadro do Figma, esticada no quadrado de `tamanho`. */
export function Faisca({ tamanho }: { tamanho: number }) {
  return (
    <Svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 39 46"
      preserveAspectRatio="none"
      aria-hidden>
      <Path
        d="M19.4998 2.70588C21.7939 16.2353 25.2351 20.2941 36.7057 23C25.2351 25.7059 21.7939 29.7647 19.4998 43.2941C17.2057 29.7647 13.7645 25.7059 2.29395 23C13.7645 20.2941 17.2057 16.2353 19.4998 2.70588Z"
        fill="#FAF2E4"
      />
    </Svg>
  );
}
