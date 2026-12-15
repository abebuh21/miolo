/**
 * @jest-environment node
 */
import { ErroDeConta } from '../errors';
import { traduzirErroDoFirebase } from '../traduzir-erro-firebase';

const GENERICA = 'Não foi possível concluir. Tente de novo.';

it.each([
  ['auth/invalid-credential', 'CREDENCIAIS_INVALIDAS', 'E-mail ou senha incorretos.'],
  ['auth/wrong-password', 'CREDENCIAIS_INVALIDAS', 'E-mail ou senha incorretos.'],
  ['auth/user-not-found', 'CREDENCIAIS_INVALIDAS', 'E-mail ou senha incorretos.'],
  ['auth/invalid-email', 'CREDENCIAIS_INVALIDAS', 'E-mail ou senha incorretos.'],
  ['auth/email-already-in-use', 'EMAIL_EM_USO', 'Já existe uma conta com esse e-mail.'],
  ['auth/weak-password', 'SENHA_FRACA', 'Escolha uma senha mais forte.'],
  [
    'auth/password-does-not-meet-requirements',
    'SENHA_FRACA',
    'Escolha uma senha mais forte.',
  ],
  [
    'auth/network-request-failed',
    'SEM_CONEXAO',
    'Sem conexão. Tente de novo quando estiver online.',
  ],
  [
    'auth/too-many-requests',
    'MUITAS_TENTATIVAS',
    'Muitas tentativas. Aguarde um pouco e tente de novo.',
  ],
  ['auth/user-disabled', 'CONTA_DESATIVADA', 'Essa conta está desativada.'],
  ['auth/requires-recent-login', 'LOGIN_RECENTE', 'Confirme sua senha e tente de novo.'],
  ['auth/no-current-user', 'SEM_SESSAO', 'Entre na sua conta para continuar.'],
  ['auth/internal-error', 'FALHA', GENERICA],
])('%s vira %s', (code, codigo, mensagem) => {
  const erro = traduzirErroDoFirebase({ code, message: 'detalhe de ana@exemplo.com' });

  expect(erro).toBeInstanceOf(ErroDeConta);
  expect(erro).toMatchObject({ codigo, message: mensagem });
});

it.each([undefined, null, 'texto', new Error('sem code'), { code: 7 }])(
  'o que não é erro do Firebase (%p) vira falha genérica',
  (entrada) => {
    expect(traduzirErroDoFirebase(entrada)).toMatchObject({ codigo: 'FALHA', message: GENERICA });
  },
);
