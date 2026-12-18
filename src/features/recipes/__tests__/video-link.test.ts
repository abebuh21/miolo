import { erroDoLinkDoVideo, linkDeVideoValido, origemDoVideo } from '../video-link';

describe('linkDeVideoValido', () => {
  it.each([
    'https://www.youtube.com/watch?v=abc123',
    'https://youtube.com/watch?v=abc123',
    'https://youtu.be/abc123',
    'http://www.youtube.com/watch?v=abc123',
    'http://exemplo.com',
    'https://exemplo.com/videos/pao?t=10#inicio',
    'https://exemplo.com:8080/video',
    'https://localhost/video',
    'HTTPS://WWW.YOUTUBE.COM/watch?v=abc123',
    'Http://exemplo.com',
  ])('aceita %s', (link) => {
    expect(linkDeVideoValido(link)).toBe(link);
  });

  it('devolve o link sem os espaços das pontas', () => {
    expect(linkDeVideoValido('  https://youtu.be/abc123 \n')).toBe('https://youtu.be/abc123');
  });

  it.each([
    ['com espaço no meio', 'https://youtu.be/abc 123'],
    ['com quebra de linha no meio', 'https://youtu.be/abc\nhttps://outro.com'],
    ['com tabulação no meio', 'https://youtu.be/abc\t123'],
    ['sem esquema', 'youtube.com/watch?v=abc123'],
    ['sem esquema e com www', 'www.youtube.com/watch?v=abc123'],
    ['javascript:', 'javascript:alert(1)'],
    ['javascript: com barras', 'javascript://youtube.com/%0Aalert(1)'],
    ['intent://', 'intent://scan/#Intent;scheme=zxing;end'],
    ['file:///', 'file:///etc/passwd'],
    ['content://', 'content://com.android.contacts/contacts'],
    ['tel:', 'tel:+5585999999999'],
    ['market://', 'market://details?id=com.exemplo'],
    ['mailto:', 'mailto:alguem@exemplo.com'],
    ['data:', 'data:text/html,<script>alert(1)</script>'],
    ['esquema colado em outro texto', 'veja https://youtu.be/abc123'],
    ['esquema colado depois de outro', 'javascript:alert(1)//https://youtu.be/abc123'],
    ['ftp://', 'ftp://exemplo.com/video'],
    ['só o esquema', 'https://'],
    ['sem host', 'https:///video'],
    ['com usuário e senha', 'https://youtube.com@evil.com/video'],
    ['com barra invertida', 'https://evil.com\\@youtube.com/'],
    ['com caractere de controle', 'https://youtu.be/abc\u0000123'],
    ['vazio', ''],
    ['só espaços', '   '],
  ])('recusa link %s', (_nome, link) => {
    expect(linkDeVideoValido(link)).toBeNull();
  });

  it.each([null, undefined])('recusa %p', (valor) => {
    expect(linkDeVideoValido(valor)).toBeNull();
  });

  it('recusa o que não é texto', () => {
    expect(linkDeVideoValido(42 as unknown as string)).toBeNull();
    expect(linkDeVideoValido({} as unknown as string)).toBeNull();
  });
});

describe('origemDoVideo', () => {
  it.each([
    'https://youtube.com/watch?v=abc',
    'https://www.youtube.com/watch?v=abc',
    'https://m.youtube.com/watch?v=abc',
    'https://youtu.be/abc',
    'http://www.youtube.com/watch?v=abc',
    'HTTPS://WWW.YOUTUBE.COM/watch?v=abc',
    'https://youtu.be',
    'https://www.youtube.com:443/watch?v=abc',
  ])('%s é do YouTube', (link) => {
    expect(origemDoVideo(link)).toBe('youtube');
  });

  it.each([
    'https://vimeo.com/123',
    'https://exemplo.com/video',
    'https://notyoutube.com/watch?v=abc',
    'https://youtube.com.evil.com/watch?v=abc',
    'https://evil.com/?youtube.com',
    'https://evil.com/youtube.com/watch',
    'https://evil.com/#youtu.be',
    'https://music.youtube.com/watch?v=abc',
    'https://youtu.be.evil.com/abc',
    'https://evil-youtube.com/abc',
  ])('%s não é do YouTube', (link) => {
    expect(origemDoVideo(link)).toBe('outro');
  });

  it('um link inválido não é do YouTube', () => {
    expect(origemDoVideo('youtube.com/watch?v=abc')).toBe('outro');
    expect(origemDoVideo('')).toBe('outro');
    expect(origemDoVideo('javascript://youtube.com/')).toBe('outro');
  });
});

describe('erroDoLinkDoVideo', () => {
  it.each([null, undefined, '', '   ', 'https://youtu.be/abc123', ' http://exemplo.com '])(
    'não acusa erro em %p',
    (texto) => {
      expect(erroDoLinkDoVideo(texto)).toBeNull();
    },
  );

  it.each(['youtube.com/watch?v=abc', 'javascript:alert(1)', 'https://', 'abc def'])(
    'acusa erro em %p',
    (texto) => {
      expect(erroDoLinkDoVideo(texto)).toBe('O link do vídeo precisa começar com http:// ou https://.');
    },
  );
});
