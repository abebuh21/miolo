import * as SecureStore from 'expo-secure-store';

import type { ArmazenamentoDeSessao, SessaoGuardada } from './auth-service';

const CHAVE = 'miolo.sessao';

function interpretar(texto: string | null): SessaoGuardada | null {
  if (!texto) return null;
  try {
    const valor = JSON.parse(texto) as Partial<SessaoGuardada> & { usuarioId?: unknown };
    if (valor.tipo === 'visitante') return { tipo: 'visitante' };
    if (valor.tipo === 'usuario' && Number.isInteger(valor.usuarioId)) {
      return { tipo: 'usuario', usuarioId: valor.usuarioId as number };
    }
  } catch {
    // Conteúdo corrompido vale como "sem sessão".
  }
  return null;
}

/** A sessão (só o id do usuário) fica no cofre do aparelho, nunca no SQLite. */
export const armazenamentoDeSessao: ArmazenamentoDeSessao = {
  async ler() {
    return interpretar(await SecureStore.getItemAsync(CHAVE));
  },
  async gravar(sessao) {
    await SecureStore.setItemAsync(CHAVE, JSON.stringify(sessao));
  },
  async limpar() {
    await SecureStore.deleteItemAsync(CHAVE);
  },
};
