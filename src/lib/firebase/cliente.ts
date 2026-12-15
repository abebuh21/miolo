/* eslint-disable @typescript-eslint/no-require-imports */
/**
 * Único lugar que carrega o SDK do Firebase, e só na primeira chamada: os `require` ficam dentro
 * das funções (os `import` do topo são só de tipo), para o app abrir igual sem configuração.
 * `require`, e não `import()`, porque o Jest do projeto não executa `import()`.
 */
import type { FirebaseApp } from 'firebase/app';
import type { Auth } from 'firebase/auth';
import type { Firestore } from 'firebase/firestore';

import { ambienteDoApp, lerConfiguracao } from './config';

export class NuvemIndisponivelErro extends Error {
  readonly name = 'NuvemIndisponivelErro';

  constructor() {
    super('A conta na nuvem não está configurada neste app.');
  }
}

function exigirConfiguracao() {
  const configuracao = lerConfiguracao(ambienteDoApp());
  if (!configuracao) throw new NuvemIndisponivelErro();
  return configuracao;
}

/** Guarda a primeira chamada; se ela falhar, a próxima tenta de novo. */
function umaVez<T>(iniciar: () => Promise<T>): () => Promise<T> {
  let pronto: Promise<T> | null = null;
  return () => {
    pronto ??= iniciar().catch((erro) => {
      pronto = null;
      throw erro;
    });
    return pronto;
  };
}

export const obterApp: () => Promise<FirebaseApp> = umaVez(async () => {
  const configuracao = exigirConfiguracao();
  const { getApp, getApps, initializeApp } = require('firebase/app') as typeof import('firebase/app');
  // O Fast Refresh reavalia este arquivo com o app do Firebase já criado.
  return getApps().length > 0 ? getApp() : initializeApp(configuracao);
});

export const obterAuth: () => Promise<Auth> = umaVez(async () => {
  const app = await obterApp();
  const { getAuth, getReactNativePersistence, initializeAuth } =
    require('firebase/auth') as typeof import('firebase/auth');
  const { default: AsyncStorage } =
    require('@react-native-async-storage/async-storage') as typeof import('@react-native-async-storage/async-storage');
  try {
    return initializeAuth(app, { persistence: getReactNativePersistence(AsyncStorage) });
  } catch (erro) {
    if ((erro as { code?: unknown }).code === 'auth/already-initialized') return getAuth(app);
    throw erro;
  }
});

export const obterFirestore: () => Promise<Firestore> = umaVez(async () => {
  const app = await obterApp();
  const { getFirestore } = require('firebase/firestore') as typeof import('firebase/firestore');
  return getFirestore(app);
});
