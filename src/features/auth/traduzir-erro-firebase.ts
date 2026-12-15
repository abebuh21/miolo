import { ErroDeConta, type CodigoDeErroDeConta } from './errors';

const CREDENCIAIS = ['CREDENCIAIS_INVALIDAS', 'E-mail ou senha incorretos.'] as const;
const SENHA_FRACA = ['SENHA_FRACA', 'Escolha uma senha mais forte.'] as const;

const TRADUCOES: Record<string, readonly [CodigoDeErroDeConta, string]> = {
  'auth/invalid-credential': CREDENCIAIS,
  'auth/wrong-password': CREDENCIAIS,
  'auth/user-not-found': CREDENCIAIS,
  'auth/invalid-email': CREDENCIAIS,
  'auth/email-already-in-use': ['EMAIL_EM_USO', 'Já existe uma conta com esse e-mail.'],
  'auth/weak-password': SENHA_FRACA,
  // É o código quando a política de senha do console recusa.
  'auth/password-does-not-meet-requirements': SENHA_FRACA,
  'auth/network-request-failed': [
    'SEM_CONEXAO',
    'Sem conexão. Tente de novo quando estiver online.',
  ],
  'auth/too-many-requests': [
    'MUITAS_TENTATIVAS',
    'Muitas tentativas. Aguarde um pouco e tente de novo.',
  ],
  'auth/user-disabled': ['CONTA_DESATIVADA', 'Essa conta está desativada.'],
  'auth/requires-recent-login': ['LOGIN_RECENTE', 'Confirme sua senha e tente de novo.'],
  'auth/no-current-user': ['SEM_SESSAO', 'Entre na sua conta para continuar.'],
};

/** O `code` de um erro do Firebase, o único dado dele que pode ir para o log. */
export function codigoDoFirebase(erro: unknown): string | undefined {
  const codigo = (erro as { code?: unknown } | null | undefined)?.code;
  return typeof codigo === 'string' ? codigo : undefined;
}

/** O que não está na tabela vira `FALHA`, com um texto genérico: o código nunca vai à tela. */
export function traduzirErroDoFirebase(erro: unknown): ErroDeConta {
  const [codigo, mensagem] = TRADUCOES[codigoDoFirebase(erro) ?? ''] ?? [
    'FALHA',
    'Não foi possível concluir. Tente de novo.',
  ];
  return new ErroDeConta(codigo, mensagem);
}
