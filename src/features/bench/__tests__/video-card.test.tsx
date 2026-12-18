import { act } from 'react';
import { Linking, StyleSheet } from 'react-native';
import { createRoot, type TestInstance } from 'test-renderer';

import { AVISO_DE_FALHA, VideoCard } from '../components/video-card';

jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));

const mockAviso = jest.fn();
jest.mock('@/components/toast', () => ({ useToast: () => mockAviso }));

const abrir = jest.spyOn(Linking, 'openURL');

async function desenhar(url: string | null | undefined) {
  const raiz = createRoot();
  await act(async () => raiz.render(<VideoCard url={url} />));
  return raiz.container;
}

const card = (tela: TestInstance) => tela.queryAll((no) => no.props.role === 'link')[0];
const textos = (tela: TestInstance) =>
  tela.queryAll((no) => no.type === 'Text').map((no) => no.children.join(''));

beforeEach(() => {
  jest.clearAllMocks();
  abrir.mockResolvedValue(undefined);
});

describe('VideoCard', () => {
  it('com link do YouTube, mostra "Abre no YouTube"', async () => {
    const tela = await desenhar('https://www.youtube.com/watch?v=abc123');

    expect(textos(tela)).toEqual(['Assistir ao vídeo', 'Abre no YouTube']);
  });

  it('com link de outro site, mostra "Abre no navegador"', async () => {
    const tela = await desenhar('https://vimeo.com/123');

    expect(textos(tela)).toEqual(['Assistir ao vídeo', 'Abre no navegador']);
  });

  it('um link que só cita o YouTube no caminho não é do YouTube', async () => {
    const tela = await desenhar('https://evil.com/?youtube.com');

    expect(textos(tela)).toContain('Abre no navegador');
  });

  it.each([
    ['nulo', null],
    ['indefinido', undefined],
    ['vazio', ''],
    ['só espaços', '   '],
    ['javascript:', 'javascript:alert(1)'],
    ['intent://', 'intent://scan/#Intent;scheme=zxing;end'],
    ['file:///', 'file:///etc/passwd'],
    ['sem esquema', 'youtube.com/watch?v=abc123'],
  ])('não aparece com link %s', async (_nome, url) => {
    const tela = await desenhar(url);

    expect(card(tela)).toBeUndefined();
    expect(textos(tela)).toEqual([]);
  });

  describe('ao tocar', () => {
    it('abre o link sem os espaços das pontas', async () => {
      const tela = await desenhar('  https://youtu.be/abc123  ');

      await act(async () => card(tela).props.onClick({}));

      expect(abrir).toHaveBeenCalledTimes(1);
      expect(abrir).toHaveBeenCalledWith('https://youtu.be/abc123');
      expect(mockAviso).not.toHaveBeenCalled();
    });

    it('se não conseguir abrir, avisa sem mostrar o link', async () => {
      abrir.mockRejectedValue(new Error('sem app para abrir https://youtu.be/abc123'));
      const tela = await desenhar('https://youtu.be/abc123');

      await act(async () => card(tela).props.onClick({}));

      expect(mockAviso).toHaveBeenCalledTimes(1);
      expect(mockAviso).toHaveBeenCalledWith(AVISO_DE_FALHA);
      expect(AVISO_DE_FALHA).toBe('Não deu para abrir o vídeo.');
      expect(JSON.stringify(mockAviso.mock.calls)).not.toContain('youtu.be');
    });

    it('nunca chama openURL com um esquema que não seja http ou https', async () => {
      for (const url of ['javascript:alert(1)', 'intent://x#Intent;end', 'file:///etc/passwd', 'tel:123']) {
        const tela = await desenhar(url);
        expect(card(tela)).toBeUndefined();
      }

      expect(abrir).not.toHaveBeenCalled();
    });
  });

  it('é um link para o leitor de tela, com nome e dica de que sai do app', async () => {
    const youtube = await desenhar('https://youtu.be/abc123');
    expect(card(youtube).props.accessibilityLabel).toBe('Assistir ao vídeo');
    expect(card(youtube).props.accessibilityHint).toBe('Abre no YouTube');

    const outro = await desenhar('https://exemplo.com/video');
    expect(card(outro).props.accessibilityHint).toBe('Abre no navegador');
  });

  it('esconde os ícones do leitor e tem pelo menos 44 px de altura', async () => {
    const tela = await desenhar('https://youtu.be/abc123');

    expect(card(tela).queryAll((no) => no.props['aria-hidden'] === true)).toHaveLength(2);
    expect(StyleSheet.flatten(card(tela).props.style).minHeight).toBeGreaterThanOrEqual(44);
  });
});
