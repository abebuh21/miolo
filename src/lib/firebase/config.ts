export type ConfiguracaoDoFirebase = {
  apiKey: string;
  authDomain: string;
  projectId: string;
  appId: string;
  storageBucket?: string;
  messagingSenderId?: string;
};

export type Ambiente = Record<string, string | undefined>;

/** `null` quando falta qualquer campo obrigatório: o app segue só com o banco local. */
export function lerConfiguracao(env: Ambiente): ConfiguracaoDoFirebase | null {
  const valor = (nome: string) => env[`EXPO_PUBLIC_FIREBASE_${nome}`]?.trim() || undefined;

  const apiKey = valor('API_KEY');
  const authDomain = valor('AUTH_DOMAIN');
  const projectId = valor('PROJECT_ID');
  const appId = valor('APP_ID');
  if (!apiKey || !authDomain || !projectId || !appId) return null;

  return {
    apiKey,
    authDomain,
    projectId,
    appId,
    storageBucket: valor('STORAGE_BUCKET'),
    messagingSenderId: valor('MESSAGING_SENDER_ID'),
  };
}

/**
 * O Expo só coloca no app as variáveis escritas assim, uma a uma, como `process.env.NOME`.
 * Passar `process.env` inteiro ou montar o nome em tempo de execução dá `undefined`.
 */
export const ambienteDoApp = (): Ambiente => ({
  EXPO_PUBLIC_FIREBASE_API_KEY: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  EXPO_PUBLIC_FIREBASE_PROJECT_ID: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  EXPO_PUBLIC_FIREBASE_APP_ID: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
});

export const nuvemDisponivel = (): boolean => lerConfiguracao(ambienteDoApp()) !== null;
