export const NOME_MIN = 2;
export const NOME_MAX = 60;
export const SENHA_MIN = 8;
const EMAIL_MAX = 254;

const FORMATO_DE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type ErrosDeCampo<Campo extends string> = Partial<Record<Campo, string>>;

export function validarNome(nome: string): string | null {
  const texto = nome.trim();
  if (!texto) return 'Escreva seu nome.';
  if (texto.length < NOME_MIN) return `O nome precisa ter pelo menos ${NOME_MIN} letras.`;
  if (texto.length > NOME_MAX) return `O nome pode ter no máximo ${NOME_MAX} caracteres.`;
  return null;
}

export function validarEmail(email: string): string | null {
  const texto = email.trim();
  if (!texto) return 'Escreva seu e-mail.';
  if (texto.length > EMAIL_MAX || !FORMATO_DE_EMAIL.test(texto)) {
    return 'Esse e-mail não parece certo. Use o formato nome@exemplo.com.';
  }
  return null;
}

export function validarSenha(senha: string): string | null {
  if (!senha) return 'Crie uma senha.';
  if (senha.length < SENHA_MIN) return `A senha precisa ter pelo menos ${SENHA_MIN} caracteres.`;
  return null;
}

export function validarConfirmacao(senha: string, confirmacao: string): string | null {
  if (!confirmacao) return 'Digite a senha de novo para confirmar.';
  if (senha !== confirmacao)
    return 'As senhas não são iguais. Digite a mesma senha nos dois campos.';
  return null;
}

function juntar<Campo extends string>(pares: [Campo, string | null][]): ErrosDeCampo<Campo> {
  const erros: ErrosDeCampo<Campo> = {};
  for (const [campo, mensagem] of pares) if (mensagem) erros[campo] = mensagem;
  return erros;
}

export type CamposDoCadastro = 'nome' | 'email' | 'senha' | 'confirmacao' | 'termos';

export function validarCadastro(entrada: {
  nome: string;
  email: string;
  senha: string;
  confirmacao: string;
  aceitouTermos: boolean;
}): ErrosDeCampo<CamposDoCadastro> {
  return juntar<CamposDoCadastro>([
    ['nome', validarNome(entrada.nome)],
    ['email', validarEmail(entrada.email)],
    ['senha', validarSenha(entrada.senha)],
    ['confirmacao', validarConfirmacao(entrada.senha, entrada.confirmacao)],
    ['termos', entrada.aceitouTermos ? null : 'Aceite os termos para criar a conta.'],
  ]);
}

export type CamposDoLogin = 'email' | 'senha';

/** No login só se confere o preenchimento: o resto é "E-mail ou senha incorretos". */
export function validarLogin(entrada: {
  email: string;
  senha: string;
}): ErrosDeCampo<CamposDoLogin> {
  return juntar<CamposDoLogin>([
    ['email', entrada.email.trim() ? null : 'Escreva seu e-mail.'],
    ['senha', entrada.senha ? null : 'Escreva sua senha.'],
  ]);
}

export type CamposDoPerfil = 'nome';

export function validarPerfil(entrada: { nome: string }): ErrosDeCampo<CamposDoPerfil> {
  return juntar<CamposDoPerfil>([['nome', validarNome(entrada.nome)]]);
}

export type CamposDaSenha = 'senhaAtual' | 'novaSenha' | 'confirmacao';

export function validarTrocaDeSenha(entrada: {
  senhaAtual: string;
  novaSenha: string;
  confirmacao: string;
}): ErrosDeCampo<CamposDaSenha> {
  const novaIgualAAtual =
    entrada.novaSenha && entrada.novaSenha === entrada.senhaAtual
      ? 'A nova senha precisa ser diferente da atual.'
      : null;
  return juntar<CamposDaSenha>([
    ['senhaAtual', entrada.senhaAtual ? null : 'Escreva sua senha atual.'],
    ['novaSenha', validarSenha(entrada.novaSenha) ?? novaIgualAAtual],
    ['confirmacao', validarConfirmacao(entrada.novaSenha, entrada.confirmacao)],
  ]);
}
