import { act } from 'react';
import { createRoot, type Root } from 'test-renderer';

import { obterReceita } from '@/db/recipes-repository';
import { avisarMudancaDeReceitas } from '@/features/recipes/recipes-changes';
import type { Receita } from '@/features/recipes/types';

import { comecarPreparo, encerrarPreparo, obterPreparo } from '../active-prep';
import {
  AVISO_RECEITA_INDISPONIVEL,
  AVISO_RECEITA_MUDOU,
  type EntradaDoPreparo,
} from '../active-state';
import { PreparoVigia } from '../preparo-vigia';

const mockAviso = jest.fn();
let mockSessao: { tipo: string } | null = { tipo: 'visitante' };

jest.mock('expo-sqlite', () => ({ useSQLiteContext: () => ({}) }));
jest.mock('@/components/toast', () => ({ useToast: () => mockAviso }));
jest.mock('@/db/recipes-repository', () => ({ obterReceita: jest.fn() }));
jest.mock('@/features/auth/auth-provider', () => ({
  useAuth: () => ({ sessao: mockSessao, usuarioId: 0 }),
}));
jest.mock('@/features/bench/use-checklist', () => ({ limparMarcacoes: jest.fn() }));
jest.mock('../timer-feedback', () => ({ avisarFimDoTempo: jest.fn(), cancelarAviso: jest.fn() }));
jest.mock('../timer-notifications', () => ({
  agendarFim: jest.fn(async () => null),
  cancelar: jest.fn(async () => undefined),
  cancelarTudo: jest.fn(async () => undefined),
  configurarNotificacoes: jest.fn(async () => undefined),
  pedirPermissao: jest.fn(async () => true),
}));

const entrada: EntradaDoPreparo = {
  receitaId: 7,
  titulo: 'Pão',
  quantidade: '8',
  versaoDaReceita: 'v1',
  passos: [{ id: 1, titulo: 'Misture', duracaoSeg: null }],
};

const lida = (parcial: Partial<Receita> = {}) =>
  ({ id: 7, excluidaEm: null, atualizadaEm: 'v1', ...parcial }) as Receita;

let raiz: Root;

const desenhar = () => act(async () => raiz.render(<PreparoVigia />));
const mudarReceitas = () => act(async () => avisarMudancaDeReceitas());

beforeEach(async () => {
  mockSessao = { tipo: 'visitante' };
  encerrarPreparo();
  jest.clearAllMocks();
  jest.spyOn(console, 'warn').mockImplementation(() => {});
  raiz = createRoot();
});

afterEach(async () => {
  await act(async () => raiz.unmount());
  encerrarPreparo();
});

describe('PreparoVigia: receita', () => {
  it('receita igual: o preparo continua e ninguém é avisado', async () => {
    jest.mocked(obterReceita).mockResolvedValue(lida());
    comecarPreparo(entrada);
    await desenhar();

    await mudarReceitas();

    expect(obterReceita).toHaveBeenCalledWith({}, 0, 7);
    expect(obterPreparo()).not.toBeNull();
    expect(mockAviso).not.toHaveBeenCalled();
  });

  it('receita editada: encerra e avisa que mudou', async () => {
    jest.mocked(obterReceita).mockResolvedValue(lida({ atualizadaEm: 'v2' }));
    comecarPreparo(entrada);
    await desenhar();

    await mudarReceitas();

    expect(obterPreparo()).toBeNull();
    expect(mockAviso).toHaveBeenCalledWith(AVISO_RECEITA_MUDOU);
  });

  it.each([
    ['na lixeira', lida({ excluidaEm: '2026-02-01T10:00:00.000Z' })],
    ['apagada', null],
  ])('receita %s: encerra e avisa que não está disponível', async (_nome, receita) => {
    jest.mocked(obterReceita).mockResolvedValue(receita);
    comecarPreparo(entrada);
    await desenhar();

    await mudarReceitas();

    expect(obterPreparo()).toBeNull();
    expect(mockAviso).toHaveBeenCalledWith(AVISO_RECEITA_INDISPONIVEL);
  });

  it('sem preparo, não consulta o banco', async () => {
    await desenhar();

    await mudarReceitas();

    expect(obterReceita).not.toHaveBeenCalled();
  });

  it('se o banco falhar, o preparo continua', async () => {
    jest.mocked(obterReceita).mockRejectedValue(new Error('falhou'));
    comecarPreparo(entrada);
    await desenhar();

    await mudarReceitas();

    expect(obterPreparo()).not.toBeNull();
    expect(mockAviso).not.toHaveBeenCalled();
  });

  it('se o preparo acabar enquanto a receita é lida, não avisa', async () => {
    let responder: (receita: Receita) => void = () => {};
    jest.mocked(obterReceita).mockReturnValue(new Promise((resolve) => (responder = resolve)));
    comecarPreparo(entrada);
    await desenhar();

    await mudarReceitas();
    encerrarPreparo();
    await act(async () => responder(lida({ atualizadaEm: 'v2' })));

    expect(mockAviso).not.toHaveBeenCalled();
  });

  it('depois de desmontar, deixa de ouvir', async () => {
    jest.mocked(obterReceita).mockResolvedValue(lida({ atualizadaEm: 'v2' }));
    comecarPreparo(entrada);
    await desenhar();
    await act(async () => raiz.unmount());

    await mudarReceitas();

    expect(obterReceita).not.toHaveBeenCalled();
    expect(obterPreparo()).not.toBeNull();
  });
});

describe('PreparoVigia: sessão', () => {
  it('sair da conta ou excluí-la encerra o preparo', async () => {
    comecarPreparo(entrada);
    await desenhar();
    expect(obterPreparo()).not.toBeNull();

    mockSessao = null;
    await desenhar();

    expect(obterPreparo()).toBeNull();
  });

  it('com sessão (conta ou sem conta), o preparo segue', async () => {
    comecarPreparo(entrada);
    await desenhar();

    mockSessao = { tipo: 'usuario' };
    await desenhar();

    expect(obterPreparo()).not.toBeNull();
  });
});
