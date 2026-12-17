import { isValidElement, type ReactElement, type ReactNode } from 'react';
import type { SvgProps } from 'react-native-svg';

import { ICONES_TROCA } from '@/features/swaps/icons';

import { trocarFundo } from '../ingredient-icon';

const ROSA = '#F7D6CE';
const MARROM = '#F3DFC1';

function preenchimentos(no: ReactNode): string[] {
  if (!isValidElement(no)) return [];
  const { fill, children } = no.props as { fill?: string; children?: ReactNode };
  const filhos = ([] as ReactNode[]).concat(children ?? []).flatMap(preenchimentos);
  return typeof fill === 'string' ? [fill, ...filhos] : filhos;
}

const desenho = (slug: 'leite' | 'manteiga' | 'acucar-refinado') =>
  (ICONES_TROCA[slug] as (props: SvgProps) => ReactElement)({ width: 40, height: 40 });

describe('trocarFundo', () => {
  it.each(['leite', 'manteiga', 'acucar-refinado'] as const)(
    'troca só o fundo rosa de %s',
    (slug) => {
      const normal = preenchimentos(desenho(slug));
      const trocado = preenchimentos(trocarFundo(desenho(slug), MARROM));

      expect(normal).toContain(ROSA);
      expect(trocado).not.toContain(ROSA);
      expect(trocado.filter((c) => c !== MARROM)).toEqual(normal.filter((c) => c !== ROSA));
      expect(trocado.filter((c) => c === MARROM)).toHaveLength(normal.filter((c) => c === ROSA).length);
    },
  );
});
