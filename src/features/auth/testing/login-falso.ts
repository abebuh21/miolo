import type { ProvedorDeLogin, UsuarioDoProvedor } from '../provedor-de-login';

type Conta = { uid: string; email: string; senha: string; nome: string | null; verificado: boolean };

const erro = (code: string) => Object.assign(new Error(code), { code });

/** Firebase Authentication de mentira, em memória, para os testes. */
export function loginFalso() {
  const contas = new Map<string, Conta>();
  let atual: Conta | null = null;
  let semRede = false;
  const falhas = new Map<keyof ProvedorDeLogin, string>();
  const chamadas: (keyof ProvedorDeLogin)[] = [];

  const paraUsuario = (conta: Conta): UsuarioDoProvedor => ({
    uid: conta.uid,
    email: conta.email,
    nome: conta.nome,
    emailVerificado: conta.verificado,
  });

  function chamar(metodo: keyof ProvedorDeLogin, precisaDeRede = true) {
    chamadas.push(metodo);
    const codigo = falhas.get(metodo);
    if (codigo) throw erro(codigo);
    if (semRede && precisaDeRede) throw erro('auth/network-request-failed');
  }

  function logado() {
    if (!atual) throw erro('auth/no-current-user');
    return atual;
  }

  const provedor: ProvedorDeLogin = {
    async criarConta(email, senha) {
      chamar('criarConta');
      if (contas.has(email)) throw erro('auth/email-already-in-use');
      atual = { uid: `uid-${contas.size + 1}`, email, senha, nome: null, verificado: false };
      contas.set(email, atual);
      return paraUsuario(atual);
    },
    async entrar(email, senha) {
      chamar('entrar');
      const conta = contas.get(email);
      if (!conta || conta.senha !== senha) throw erro('auth/invalid-credential');
      atual = conta;
      return paraUsuario(conta);
    },
    async sair() {
      chamar('sair', false);
      atual = null;
    },
    async usuarioAtual() {
      chamar('usuarioAtual', false);
      return atual ? paraUsuario(atual) : null;
    },
    async aguardarPronto() {
      chamar('aguardarPronto', false);
    },
    async atualizarNome(nome) {
      chamar('atualizarNome');
      logado().nome = nome;
    },
    async reautenticar(email, senha) {
      chamar('reautenticar');
      if (logado().email !== email || logado().senha !== senha) {
        throw erro('auth/invalid-credential');
      }
    },
    async trocarSenha(nova) {
      chamar('trocarSenha');
      logado().senha = nova;
    },
    async excluir() {
      chamar('excluir');
      contas.delete(logado().email);
      atual = null;
    },
    async enviarRedefinicaoDeSenha(email) {
      chamar('enviarRedefinicaoDeSenha');
      if (!contas.has(email)) throw erro('auth/user-not-found');
    },
    async enviarVerificacaoDeEmail() {
      chamar('enviarVerificacaoDeEmail');
      logado();
    },
    async recarregar() {
      chamar('recarregar');
      logado();
    },
  };

  return {
    provedor,
    chamadas,
    conta: (email: string) => contas.get(email),
    ficarSemRede: (valor = true) => {
      semRede = valor;
    },
    falhar: (metodo: keyof ProvedorDeLogin, codigo: string) => falhas.set(metodo, codigo),
    /** Como se a conta tivesse sido apagada ou o acesso revogado pelo console. */
    esquecerUsuario: () => {
      atual = null;
    },
  };
}
