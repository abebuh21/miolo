/**
 * @jest-environment node
 */
import { criarNuvemDoFirestore } from '../firestore-nuvem';

/** Só o que é lógica nossa sobre o SDK: a ordem e as páginas da exclusão, e a conferência da conta. */
const mockOperacoes: string[] = [];
let mockRestantes: number;
let mockUsuario: { uid: string; reload: () => Promise<void> } | null;

jest.mock('@/lib/firebase/cliente', () => ({
  obterAuth: async () => ({ authStateReady: async () => {}, currentUser: mockUsuario }),
  obterFirestore: async () => ({}),
}));

jest.mock('firebase/firestore', () => ({
  collection: (_db: unknown, ...caminho: string[]) => caminho.join('/'),
  doc: (_db: unknown, ...caminho: string[]) => caminho.join('/'),
  limit: (quantos: number) => quantos,
  query: (caminho: string, quantos: number) => ({ caminho, quantos }),
  getDocsFromServer: async ({ quantos }: { quantos: number }) => {
    mockOperacoes.push('ler');
    const total = Math.min(quantos, mockRestantes);
    return { docs: Array.from({ length: total }, (_, i) => ({ ref: i })) };
  },
  writeBatch: () => {
    let total = 0;
    return {
      delete: () => (total += 1),
      commit: async () => {
        mockRestantes -= total;
        mockOperacoes.push(`lote de ${total}`);
      },
    };
  },
  deleteDoc: async () => {
    mockOperacoes.push('pessoa');
  },
}));

const comCodigo = (code: string) =>
  Object.assign(new Error('usuarios/segredo não existe'), { code });

beforeEach(() => {
  mockOperacoes.length = 0;
  mockRestantes = 0;
  mockUsuario = { uid: 'uid-de-teste', reload: async () => {} };
});

it('apaga em páginas de 400 e o documento da pessoa por último', async () => {
  mockRestantes = 900;

  await criarNuvemDoFirestore().apagarTudo('uid-de-teste', async () => {
    mockOperacoes.push('aviso');
  });

  expect(mockOperacoes).toEqual([
    'ler',
    'aviso',
    'lote de 400',
    'ler',
    'lote de 400',
    'ler',
    'lote de 100',
    'ler',
    'pessoa',
  ]);
});

it('sem receitas, avisa antes de apagar a pessoa', async () => {
  await criarNuvemDoFirestore().apagarTudo('uid-de-teste', async () => {
    mockOperacoes.push('aviso');
  });

  expect(mockOperacoes).toEqual(['ler', 'aviso', 'pessoa']);
});

it('confere a conta no servidor antes de dizer quem está logado', async () => {
  mockUsuario!.reload = jest.fn(async () => {});

  expect(await criarNuvemDoFirestore().uidLogado()).toBe('uid-de-teste');
  expect(mockUsuario!.reload).toHaveBeenCalled();
});

it('com a conta excluída, repassa só o código', async () => {
  mockUsuario!.reload = () => Promise.reject(comCodigo('auth/user-token-expired'));

  await expect(criarNuvemDoFirestore().uidLogado()).rejects.toMatchObject({
    code: 'auth/user-token-expired',
    message: expect.not.stringContaining('segredo'),
  });
});

it('sem ninguém no Firebase, avisa que a sessão acabou', async () => {
  mockUsuario = null;

  await expect(criarNuvemDoFirestore().uidLogado()).rejects.toMatchObject({
    code: 'auth/no-current-user',
  });
});
