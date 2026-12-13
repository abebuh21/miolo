import { Baloo2_500Medium } from '@expo-google-fonts/baloo-2/500Medium';
import { Baloo2_600SemiBold } from '@expo-google-fonts/baloo-2/600SemiBold';
import { Baloo2_700Bold } from '@expo-google-fonts/baloo-2/700Bold';
import { Baloo2_800ExtraBold } from '@expo-google-fonts/baloo-2/800ExtraBold';
import { Caprasimo_400Regular } from '@expo-google-fonts/caprasimo/400Regular';
import { useFonts } from 'expo-font';
import { useCallback, useEffect, useState } from 'react';

import { registrarAviso } from '@/lib/log';

/**
 * Junta o que o app precisa para sair da splash: fontes, banco e sessão (a splash só some
 * depois de saber se há alguém logado, para abrir direto na tela certa).
 * - `pronto`: fontes, banco e sessão prontos.
 * - `fontesResolvidas`: as fontes carregaram ou falharam; já dá para montar as telas.
 * - `erro`: as fontes falharam. O app segue com a fonte do sistema.
 * - `marcarBancoPronto`: chamado por `SinalDoBanco`, que só monta depois das migrações.
 * - `marcarSessaoPronta`: chamado por `SinalDaSessao` quando a sessão guardada foi lida.
 */
export function useAppReady() {
  const [fontesCarregadas, erroDeFonte] = useFonts({
    Caprasimo_400Regular,
    Baloo2_500Medium,
    Baloo2_600SemiBold,
    Baloo2_700Bold,
    Baloo2_800ExtraBold,
  });
  const [bancoPronto, setBancoPronto] = useState(false);
  const marcarBancoPronto = useCallback(() => setBancoPronto(true), []);
  const [sessaoPronta, setSessaoPronta] = useState(false);
  const marcarSessaoPronta = useCallback(() => setSessaoPronta(true), []);

  const erro = erroDeFonte !== null;
  const fontesResolvidas = fontesCarregadas || erro;

  useEffect(() => {
    if (erroDeFonte) {
      registrarAviso('Não foi possível carregar as fontes do Miolo.', erroDeFonte);
    }
  }, [erroDeFonte]);

  return {
    pronto: fontesResolvidas && bancoPronto && sessaoPronta,
    fontesResolvidas,
    erro,
    marcarBancoPronto,
    marcarSessaoPronta,
  };
}
