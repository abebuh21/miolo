import { useEffect } from 'react';
import { BackHandler } from 'react-native';

/**
 * Intercepta o botão voltar do Android e pede confirmação em vez de sair.
 * No iOS, o gesto de voltar é desligado na rota (`gestureEnabled: false`).
 * Mandar o app para segundo plano não passa por aqui, então não conta como sair.
 */
export function useExitGuard(pedirSaida: () => void, habilitado = true) {
  useEffect(() => {
    if (!habilitado) return;
    const inscricao = BackHandler.addEventListener('hardwareBackPress', () => {
      pedirSaida();
      return true;
    });
    return () => inscricao.remove();
  }, [pedirSaida, habilitado]);
}
