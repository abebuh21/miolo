import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import { useEffect, useState } from 'react';

import { registrarAviso } from '@/lib/log';

const TAG = 'miolo-preparo';

/** `ativo` só vira `true` se o sistema aceitou manter a tela ligada. */
export function useKeepAwake(habilitado = true) {
  const [ativo, setAtivo] = useState(false);

  useEffect(() => {
    if (!habilitado) return;
    let ativa = true;

    activateKeepAwakeAsync(TAG)
      .then(() => {
        if (ativa) setAtivo(true);
      })
      .catch((erro) => registrarAviso('Não foi possível manter a tela ligada.', erro));

    return () => {
      ativa = false;
      setAtivo(false);
      deactivateKeepAwake(TAG).catch(() => {});
    };
  }, [habilitado]);

  return { ativo: habilitado && ativo };
}
