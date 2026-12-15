/** Códigos de erro do Firebase que o app trata por grupo. */
export const CODIGOS_DE_REDE = ['unavailable', 'deadline-exceeded', 'auth/network-request-failed'];

/** A conta não vale mais (apagada, desativada ou com o acesso revogado): é voltar ao login. */
export const CODIGOS_DE_SESSAO_ENCERRADA = [
  'auth/user-not-found',
  'auth/user-token-expired',
  'auth/user-disabled',
  'auth/no-current-user',
  'unauthenticated',
];
