import { router } from 'expo-router';

import { silenciarAlarme, type VisaoDoPreparo } from './active-prep';

/** Abre a tela do preparo em andamento, na escala que ele já tinha. Se o alarme toca, isto já responde a ele. */
export function voltarAoPreparo({ receitaId, quantidade }: Pick<VisaoDoPreparo, 'receitaId' | 'quantidade'>) {
  silenciarAlarme();
  router.push({
    pathname: '/receita/[id]/preparo',
    params: { id: String(receitaId), quantidade },
  });
}
