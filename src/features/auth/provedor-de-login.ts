export type UsuarioDoProvedor = {
  uid: string;
  email: string;
  nome: string | null;
  emailVerificado: boolean;
};

/**
 * O que o serviço da nuvem precisa de quem autentica. Os erros saem com um `code` no formato do
 * Firebase (`auth/...`).
 */
export interface ProvedorDeLogin {
  criarConta(email: string, senha: string): Promise<UsuarioDoProvedor>;
  entrar(email: string, senha: string): Promise<UsuarioDoProvedor>;
  sair(): Promise<void>;
  usuarioAtual(): Promise<UsuarioDoProvedor | null>;
  /** Espera a sessão guardada no aparelho ser restaurada. */
  aguardarPronto(): Promise<void>;
  atualizarNome(nome: string): Promise<void>;
  reautenticar(email: string, senha: string): Promise<void>;
  trocarSenha(nova: string): Promise<void>;
  excluir(): Promise<void>;
  enviarRedefinicaoDeSenha(email: string): Promise<void>;
  enviarVerificacaoDeEmail(): Promise<void>;
  /** Busca de novo os dados da conta no servidor (a confirmação do e-mail, por exemplo). */
  recarregar(): Promise<void>;
}
