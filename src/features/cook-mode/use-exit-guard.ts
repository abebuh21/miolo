import { useEffect } from 'react';
import { BackHandler } from 'react-native';

/**
 * Intercepta o botão voltar do Android e chama `aoVoltar` em vez de sair da tela: no preparo ele
 * minimiza, e na tela "pronta" leva à Estante.
 * No iOS, o gesto de voltar é desligado na rota (`gestureEnabled: false`).
 * Mandar o app para segundo plano não passa por aqui, então não conta como sair.
 */
export function useExitGuard(aoVoltar: () => void, habilitado = true) {
  useEffect(() => {
    if (!habilitado) return;
    const inscricao = BackHandler.addEventListener('hardwareBackPress', () => {
      aoVoltar();
      return true;
    });
    return () => inscricao.remove();
  }, [aoVoltar, habilitado]);
}
