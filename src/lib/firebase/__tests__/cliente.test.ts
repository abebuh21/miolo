const mockApp = { nome: 'app' };
const mockInitializeApp = jest.fn(() => mockApp);
const mockInitializeAuth = jest.fn(() => ({ nome: 'auth' }));
const mockGetFirestore = jest.fn(() => ({ nome: 'firestore' }));
const mockInitializeFirestore = jest.fn((_app: unknown, _opcoes: unknown) => ({
  nome: 'firestore',
}));
const mockCarregados: string[] = [];

jest.mock('firebase/app', () => {
  mockCarregados.push('app');
  return { getApps: () => [], getApp: () => mockApp, initializeApp: mockInitializeApp };
});
jest.mock('firebase/auth', () => {
  mockCarregados.push('auth');
  return {
    getAuth: jest.fn(),
    getReactNativePersistence: (armazenamento: unknown) => ({ armazenamento }),
    initializeAuth: mockInitializeAuth,
  };
});
jest.mock('firebase/firestore', () => {
  mockCarregados.push('firestore');
  return {
    getFirestore: mockGetFirestore,
    initializeFirestore: mockInitializeFirestore,
    setLogLevel: jest.fn(),
  };
});
jest.mock('@react-native-async-storage/async-storage', () => ({
  __esModule: true,
  default: { nome: 'armazenamento' },
}));

const CONFIGURACAO = {
  EXPO_PUBLIC_FIREBASE_API_KEY: 'chave-de-exemplo',
  EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN: 'exemplo.firebaseapp.com',
  EXPO_PUBLIC_FIREBASE_PROJECT_ID: 'exemplo',
  EXPO_PUBLIC_FIREBASE_APP_ID: '1:000000000000:web:exemplo',
};

const original = { ...process.env };

// Cada teste precisa de uma cópia nova do módulo, depois do `resetModules`.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const carregarCliente = () => require('../cliente') as typeof import('../cliente');

beforeEach(() => {
  jest.resetModules();
  jest.clearAllMocks();
  mockCarregados.length = 0;
  for (const nome of Object.keys(CONFIGURACAO)) delete process.env[nome];
});

afterAll(() => {
  process.env = original;
});

describe('sem configuração', () => {
  it.each(['obterApp', 'obterAuth', 'obterFirestore'] as const)(
    '%s lança NuvemIndisponivelErro sem carregar o SDK',
    async (funcao) => {
      const cliente = carregarCliente();

      await expect(cliente[funcao]()).rejects.toBeInstanceOf(cliente.NuvemIndisponivelErro);

      expect(mockCarregados).toEqual([]);
    },
  );
});

describe('com configuração', () => {
  beforeEach(() => Object.assign(process.env, CONFIGURACAO));

  it('importar o cliente não carrega o SDK', () => {
    carregarCliente();

    expect(mockCarregados).toEqual([]);
  });

  it('inicia uma vez só, mesmo com chamadas ao mesmo tempo', async () => {
    const { obterAuth, obterFirestore } = carregarCliente();

    await Promise.all([obterAuth(), obterAuth(), obterFirestore(), obterFirestore()]);

    expect(mockInitializeApp).toHaveBeenCalledTimes(1);
    expect(mockInitializeAuth).toHaveBeenCalledTimes(1);
    expect(mockInitializeFirestore).toHaveBeenCalledTimes(1);
  });

  it('o Firestore detecta quando precisa de long polling', async () => {
    const { obterFirestore } = carregarCliente();

    await obterFirestore();

    expect(mockInitializeFirestore).toHaveBeenCalledWith(mockApp, {
      experimentalAutoDetectLongPolling: true,
    });
  });

  it('com o Firestore já criado, usa o que existe', async () => {
    mockInitializeFirestore.mockImplementationOnce(() => {
      throw Object.assign(new Error('já criado'), { code: 'failed-precondition' });
    });
    const { obterFirestore } = carregarCliente();

    await obterFirestore();

    expect(mockGetFirestore).toHaveBeenCalledWith(mockApp);
  });

  it('o Auth guarda a sessão no AsyncStorage', async () => {
    const { obterAuth } = carregarCliente();

    await obterAuth();

    expect(mockInitializeAuth).toHaveBeenCalledWith(mockApp, {
      persistence: { armazenamento: { nome: 'armazenamento' } },
    });
  });

  it('depois de uma falha, tenta de novo', async () => {
    mockInitializeApp.mockImplementationOnce(() => {
      throw new Error('falhou');
    });
    const { obterApp } = carregarCliente();

    await expect(obterApp()).rejects.toThrow('falhou');
    await expect(obterApp()).resolves.toBe(mockApp);
  });
});
