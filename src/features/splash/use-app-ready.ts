import { Baloo2_500Medium } from '@expo-google-fonts/baloo-2/500Medium';
import { Baloo2_600SemiBold } from '@expo-google-fonts/baloo-2/600SemiBold';
import { Baloo2_700Bold } from '@expo-google-fonts/baloo-2/700Bold';
import { Baloo2_800ExtraBold } from '@expo-google-fonts/baloo-2/800ExtraBold';
import { Caprasimo_400Regular } from '@expo-google-fonts/caprasimo/400Regular';
import { useFonts } from 'expo-font';
import { useCallback, useEffect, useState } from 'react';

/**
 * Junta o que o app precisa para sair da splash: fontes e banco.
 * - `pronto`: fontes e banco prontos.
 * - `fontesResolvidas`: as fontes carregaram ou falharam; já dá para montar as telas.
 * - `erro`: as fontes falharam. O app segue com a fonte do sistema.
 * - `marcarBancoPronto`: chamado por `SinalDoBanco`, que só monta depois das migrações.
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

  const erro = erroDeFonte !== null;
  const fontesResolvidas = fontesCarregadas || erro;

  useEffect(() => {
    if (erroDeFonte) {
      console.warn('Não foi possível carregar as fontes do Miolo.', erroDeFonte);
    }
  }, [erroDeFonte]);

  return {
    pronto: fontesResolvidas && bancoPronto,
    fontesResolvidas,
    erro,
    marcarBancoPronto,
  };
}
