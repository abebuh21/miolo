import { act } from 'react';
import { createRoot, type TestInstance } from 'test-renderer';

import type { Receita } from '@/features/recipes/types';

import { BenchHeader } from '../components/bench-header';

jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));
jest.mock('@/components/toast', () => ({ useToast: () => jest.fn() }));
jest.mock('@/features/recipes/components/recipe-icon', () => ({
  corDoFundo: () => '#FFFFFF',
  RecipeIcon: () => null,
}));

function receita(videoUrl: string | null): Receita {
  return {
    id: 1,
    titulo: 'Pão de leite macio',
    categoria: 'paes',
    icone: 'pao-de-leite',
    origem: 'nativa',
    nivel: 'facil',
    tempoTotalMin: 120,
    videoUrl,
  } as unknown as Receita;
}

async function desenhar(videoUrl: string | null) {
  const raiz = createRoot();
  await act(async () =>
    raiz.render(<BenchHeader receita={receita(videoUrl)} onVoltar={jest.fn()} onEditar={jest.fn()} />),
  );
  return raiz.container;
}

const card = (tela: TestInstance) => tela.queryAll((no) => no.props.role === 'link');
const etiquetas = (tela: TestInstance) =>
  tela.queryAll((no) => no.props.accessibilityLabel === 'Fácil · 2 horas');

/** A ordem em que o título, as etiquetas e o card aparecem. */
function ordem(tela: TestInstance) {
  return tela
    .queryAll(
      (no) =>
        no.props.role === 'heading' ||
        no.props.role === 'link' ||
        typeof no.props.accessibilityLabel === 'string' && no.props.accessibilityLabel.includes('·'),
    )
    .map((no) => (no.props.role === 'heading' ? 'título' : no.props.role === 'link' ? 'vídeo' : 'etiquetas'));
}

describe('BenchHeader: vídeo', () => {
  it('com vídeo, mostra o card logo abaixo das etiquetas', async () => {
    const tela = await desenhar('https://youtu.be/abc123');

    expect(card(tela)).toHaveLength(1);
    expect(etiquetas(tela)).toHaveLength(1);
    expect(ordem(tela)).toEqual(['título', 'etiquetas', 'vídeo']);
  });

  it.each([null, '', '   ', 'javascript:alert(1)', 'youtube.com/watch?v=abc'])(
    'sem vídeo válido (%p), o cabeçalho não muda',
    async (videoUrl) => {
      const tela = await desenhar(videoUrl);

      expect(card(tela)).toHaveLength(0);
      expect(ordem(tela)).toEqual(['título', 'etiquetas']);
    },
  );
});
