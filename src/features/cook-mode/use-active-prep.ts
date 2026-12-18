import { useSyncExternalStore } from 'react';

import {
  assinarRelogio,
  assinarVisao,
  lerTimer,
  lerVisao,
  type VisaoDoPreparo,
} from './active-prep';
import type { EstadoDoTimer } from './timer';

/** O preparo em andamento (passo, minimizado), sem o relógio: não renderiza a cada 250 ms. */
export function usePreparoAtivo(): VisaoDoPreparo | null {
  return useSyncExternalStore(assinarVisao, lerVisao, lerVisao);
}

const lerMinimizado = () => lerVisao()?.minimizado ?? false;

/** `true` com um preparo ativo fora da tela do Mão na massa. */
export function usePreparoMinimizado(): boolean {
  return useSyncExternalStore(assinarVisao, lerMinimizado, lerMinimizado);
}

/** O timer do passo atual. Quem assina renderiza a cada tique: só a tela do preparo e o mini card. */
export function useRelogioDoPasso(): EstadoDoTimer | null {
  return useSyncExternalStore(assinarRelogio, lerTimer, lerTimer);
}
