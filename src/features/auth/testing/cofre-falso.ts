import type { ArmazenamentoDeTentativas } from '../login-attempts';

/** Cofre em memória para os testes do limite de tentativas. */
export function cofreFalso(inicial: string | null = null) {
  let texto = inicial;
  return {
    ler: async () => texto,
    gravar: async (novo: string) => {
      texto = novo;
    },
    get texto() {
      return texto;
    },
  } satisfies ArmazenamentoDeTentativas & { readonly texto: string | null };
}
