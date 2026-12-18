/**
 * O link do vídeo vem do que a pessoa digitou, do catálogo e da nuvem, então só `http` e `https`
 * chegam a ser abertos. Nada aqui usa `URL`, que no Hermes é limitado: a conferência é por expressão
 * regular, de propósito estreita (sem usuário e senha, sem barra invertida, sem espaços).
 */
const LINK = /^https?:\/\/((?:[a-z0-9-]+\.)*[a-z0-9-]+)(?::\d{1,5})?(?:[/?#]\S*)?$/i;
const CARACTERE_DE_CONTROLE = /[\u0000-\u001F\u007F]/;

const HOSTS_DO_YOUTUBE = new Set(['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtu.be']);

export type OrigemDoVideo = 'youtube' | 'outro';

/** O link sem os espaços das pontas, se for `http://` ou `https://` com um host; senão, `null`. */
export function linkDeVideoValido(texto: string | null | undefined): string | null {
  if (typeof texto !== 'string') return null;
  const link = texto.trim();
  if (CARACTERE_DE_CONTROLE.test(link)) return null;
  return LINK.test(link) ? link : null;
}

/** Só o host decide: `https://evil.com/?youtube.com` e `youtube.com.evil.com` não são YouTube. */
export function origemDoVideo(link: string): OrigemDoVideo {
  const host = LINK.exec(link.trim())?.[1]?.toLowerCase();
  return host && HOSTS_DO_YOUTUBE.has(host) ? 'youtube' : 'outro';
}

export const MENSAGEM_DE_LINK_INVALIDO = 'O link do vídeo precisa começar com http:// ou https://.';

/**
 * A mensagem do formulário para o link do vídeo, ou `null` se está certo ou vazio (o campo é
 * opcional). Só o formulário confere: receitas já salvas ou vindas da nuvem com um link ruim
 * continuam valendo, e o card simplesmente não aparece.
 */
export function erroDoLinkDoVideo(texto: string | null | undefined): string | null {
  if (!texto?.trim()) return null;
  return linkDeVideoValido(texto) === null ? MENSAGEM_DE_LINK_INVALIDO : null;
}
