/* eslint-disable @typescript-eslint/no-require-imports */
import type { Auth, User } from 'firebase/auth';

import { obterAuth } from '@/lib/firebase/cliente';

import type { ProvedorDeLogin, UsuarioDoProvedor } from './provedor-de-login';

/** Carregado só quando usado, como em `cliente.ts`. */
const sdk = () => require('firebase/auth') as typeof import('firebase/auth');

const paraUsuario = (usuario: User): UsuarioDoProvedor => ({
  uid: usuario.uid,
  email: usuario.email ?? '',
  nome: usuario.displayName,
  emailVerificado: usuario.emailVerified,
});

async function logado(): Promise<User> {
  const auth = await obterAuth();
  // Logo ao abrir, a pessoa guardada no aparelho pode ainda não ter sido restaurada.
  await auth.authStateReady();
  if (!auth.currentUser) {
    throw Object.assign(new Error('Sem usuário do Firebase.'), { code: 'auth/no-current-user' });
  }
  return auth.currentUser;
}

/** Os e-mails do Firebase saem no idioma do app. */
async function authEmPortugues(): Promise<Auth> {
  const auth = await obterAuth();
  auth.languageCode = 'pt-BR';
  return auth;
}

export function criarLoginDoFirebase(): ProvedorDeLogin {
  return {
    async criarConta(email, senha) {
      const auth = await obterAuth();
      const { user } = await sdk().createUserWithEmailAndPassword(auth, email, senha);
      return paraUsuario(user);
    },

    async entrar(email, senha) {
      const auth = await obterAuth();
      const { user } = await sdk().signInWithEmailAndPassword(auth, email, senha);
      return paraUsuario(user);
    },

    async sair() {
      await sdk().signOut(await obterAuth());
    },

    async usuarioAtual() {
      const { currentUser } = await obterAuth();
      return currentUser ? paraUsuario(currentUser) : null;
    },

    async aguardarPronto() {
      await (await obterAuth()).authStateReady();
    },

    async atualizarNome(nome) {
      await sdk().updateProfile(await logado(), { displayName: nome });
    },

    async reautenticar(email, senha) {
      const usuario = await logado();
      const { EmailAuthProvider, reauthenticateWithCredential } = sdk();
      await reauthenticateWithCredential(usuario, EmailAuthProvider.credential(email, senha));
    },

    async trocarSenha(nova) {
      await sdk().updatePassword(await logado(), nova);
    },

    async excluir() {
      await sdk().deleteUser(await logado());
    },

    async enviarRedefinicaoDeSenha(email) {
      await sdk().sendPasswordResetEmail(await authEmPortugues(), email);
    },

    async enviarVerificacaoDeEmail() {
      await authEmPortugues();
      await sdk().sendEmailVerification(await logado());
    },

    async recarregar() {
      await (await logado()).reload();
    },
  };
}
