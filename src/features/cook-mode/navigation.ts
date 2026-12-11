import { router } from 'expo-router';

/** Volta para a Bancada que já está na pilha, mantendo a escala. */
export function voltarParaBancada(id: number, quantidade?: string) {
  router.dismissTo({
    pathname: '/receita/[id]',
    params: quantidade === undefined ? { id: String(id) } : { id: String(id), quantidade },
  });
}

export function abrirPronta(id: number, quantidade: string, duracaoSeg: number) {
  router.replace({
    pathname: '/receita/[id]/pronta',
    params: { id: String(id), quantidade, duracaoSeg: String(duracaoSeg) },
  });
}

export function irParaEstante() {
  router.dismissTo('/');
}
