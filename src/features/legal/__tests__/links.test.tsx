import { act, type ReactElement } from 'react';
import { createRoot, type TestInstance } from 'test-renderer';

import RootLayout from '@/app/_layout';
import { CadastroScreen } from '@/features/auth/components/cadastro-screen';
import { LoginScreen } from '@/features/auth/components/login-screen';
import { ProfileScreen } from '@/features/profile/components/profile-screen';

// A primeira renderização, sem cache, passa dos 5 s padrão.
jest.setTimeout(30_000);

const mockPush = jest.fn();
let mockAuth: Record<string, unknown>;

jest.mock('expo-router', () => {
  const { View } = jest.requireActual('react-native');
  function Stack({ children }: { children: React.ReactNode }) {
    return children;
  }
  Stack.Protected = function Protected(props: { guard: boolean; children: React.ReactNode }) {
    return props.guard ? props.children : null;
  };
  Stack.Screen = function Screen({ name }: { name: string }) {
    return <View testID={`rota:${name}`} />;
  };
  return {
    Stack,
    DefaultTheme: { colors: {} },
    ThemeProvider: ({ children }: { children: React.ReactNode }) => children,
    router: { push: (rota: string) => mockPush(rota), canGoBack: () => true },
    useFocusEffect: () => {},
  };
});
jest.mock('@/features/auth/auth-provider', () => ({
  useAuth: () => mockAuth,
  AuthProvider: ({ children }: { children: React.ReactNode }) => children,
  SinalDaSessao: () => null,
}));
jest.mock('expo-splash-screen', () => ({
  preventAutoHideAsync: jest.fn(),
  hideAsync: jest.fn().mockResolvedValue(undefined),
}));
jest.mock('expo-sqlite', () => ({
  SQLiteProvider: ({ children }: { children: React.ReactNode }) => children,
}));
jest.mock('expo-status-bar', () => ({ StatusBar: () => null }));
jest.mock('react-native-gesture-handler', () => ({
  GestureHandlerRootView: ({ children }: { children: React.ReactNode }) => children,
}));
jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
}));
jest.mock('expo-image', () => ({ Image: () => null }));
jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));
jest.mock('@/db/init', () => ({ NOME_DO_BANCO: 'teste.db', prepararBanco: jest.fn() }));
jest.mock('@/components/database-loading', () => ({ DatabaseLoading: () => null }));
jest.mock('@/components/toast', () => ({
  ToastProvider: ({ children }: { children: React.ReactNode }) => children,
  useToast: () => jest.fn(),
}));
jest.mock('@/components/confirm-modal', () => ({ ConfirmModal: () => null }));
jest.mock('@/features/auth/components/pergunta-de-adocao', () => ({
  PerguntaDeAdocao: () => null,
}));
jest.mock('@/features/cook-mode/preparo-vigia', () => ({ PreparoVigia: () => null }));
jest.mock('@/features/splash/animated-splash', () => {
  const { useEffect } = jest.requireActual('react');
  return {
    AnimatedSplash: ({ onDesenhada }: { onDesenhada: () => void }) => {
      useEffect(() => onDesenhada(), [onDesenhada]);
      return null;
    },
  };
});
jest.mock('@/features/splash/banco-pronto', () => ({ SinalDoBanco: () => null }));
jest.mock('@/features/splash/use-app-ready', () => ({
  useAppReady: () => ({ pronto: true, fontesResolvidas: true }),
}));
jest.mock('@/features/sync/sincronizacao-provider', () => ({
  SincronizacaoProvider: ({ children }: { children: React.ReactNode }) => children,
}));
jest.mock('@/features/sync/components/copia-na-nuvem', () => ({ CopiaNaNuvem: () => null }));
jest.mock('@/features/profile/use-contagem', () => ({
  useContagem: () => ({ contagem: { criadas: 0, salvas: 0, naLixeira: 0 }, falhou: false }),
}));
jest.mock('@/features/profile/components/aviso-de-email', () => ({ AvisoDeEmail: () => null }));
jest.mock('@/features/profile/components/delete-account-modal', () => ({
  DeleteAccountModal: () => null,
}));

const SEM_SESSAO = { carregando: false, sessao: null, usuario: null, naNuvem: true };

beforeEach(() => {
  mockPush.mockClear();
  mockAuth = { ...SEM_SESSAO };
});

async function desenhar(tela: ReactElement): Promise<TestInstance> {
  const raiz = createRoot();
  await act(async () => raiz.render(tela));
  return raiz.container;
}

async function tocarNosLinks(tela: TestInstance, rotulo: string, quantos: number) {
  const links = tela.queryAll(
    (no) => no.props.accessibilityRole === 'link' && no.props.accessibilityLabel === rotulo,
  );
  expect(links).toHaveLength(quantos);
  // Os links dentro da frase do aceite são texto aninhado, que guarda o toque em `onPress`.
  for (const link of links) await act(async () => (link.props.onClick ?? link.props.onPress)({}));
}

// No cadastro são dois de cada: na linha do aceite e no rodapé.
describe.each([
  ['cadastro', <CadastroScreen key="c" />, {}, 2],
  ['login', <LoginScreen key="l" />, {}, 1],
  ['perfil sem conta', <ProfileScreen key="v" />, {}, 1],
  [
    'perfil com conta',
    <ProfileScreen key="p" />,
    { usuario: { id: 1, nome: 'Ana', email: 'ana@exemplo.com', fotoUri: null } },
    1,
  ],
])('%s', (_, elemento, auth, quantos) => {
  it('tem os links para os dois textos', async () => {
    mockAuth = { ...SEM_SESSAO, ...auth };
    const tela = await desenhar(elemento);

    await tocarNosLinks(tela, 'Termos de uso', quantos);
    await tocarNosLinks(tela, 'Política de privacidade', quantos);

    expect(new Set(mockPush.mock.calls.flat())).toEqual(new Set(['/termos', '/privacidade']));
    expect(mockPush).toHaveBeenCalledTimes(2 * quantos);
  });
});

const rotas = async () =>
  (await desenhar(<RootLayout />))
    .queryAll((no) => String(no.props.testID).startsWith('rota:'))
    .map((no) => no.props.testID.slice('rota:'.length));

it('os textos abrem sem sessão, e o login continua sendo a primeira tela', async () => {
  const semSessao = await rotas();

  expect(semSessao).toEqual(expect.arrayContaining(['termos', 'privacidade']));
  expect(semSessao[0]).toBe('(auth)/login');
});

it('os textos abrem com sessão', async () => {
  mockAuth = { ...SEM_SESSAO, sessao: { tipo: 'visitante' } };

  expect(await rotas()).toEqual(expect.arrayContaining(['(tabs)', 'termos', 'privacidade']));
});
