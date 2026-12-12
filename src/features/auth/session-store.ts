import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

import type { ArmazenamentoDeSessao, SessaoGuardada } from './auth-service';

const CHAVE = 'miolo.sessao';

/** No navegador (só usado em desenvolvimento) não existe cofre; cai para o localStorage. */
const naWeb = Platform.OS === 'web';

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
    const texto = naWeb
      ? (globalThis.localStorage?.getItem(CHAVE) ?? null)
      : await SecureStore.getItemAsync(CHAVE);
    return interpretar(texto);
  },
  async gravar(sessao) {
    const texto = JSON.stringify(sessao);
    if (naWeb) globalThis.localStorage?.setItem(CHAVE, texto);
    else await SecureStore.setItemAsync(CHAVE, texto);
  },
  async limpar() {
    if (naWeb) globalThis.localStorage?.removeItem(CHAVE);
    else await SecureStore.deleteItemAsync(CHAVE);
  },
};
