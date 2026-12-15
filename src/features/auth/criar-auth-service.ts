import { avisarEdicaoLocal } from '@/db/edicoes-locais';
import { reiniciarSincronizacao } from '@/db/sync-repository';
import { criarNuvemDoFirestore } from '@/features/sync/firestore-nuvem';
import { pausarSincronizacao, retomarSincronizacao } from '@/features/sync/sincronizar';
import { nuvemDisponivel } from '@/lib/firebase/config';

import { criarAuthServiceLocal, type AuthService, type DependenciasDoAuth } from './auth-service';
import { criarAuthServiceNuvem } from './auth-service-nuvem';
import { criarLoginDoFirebase } from './firebase-login';

/** O único lugar que escolhe entre a conta na nuvem e a local. */
export function criarAuthService(dependencias: DependenciasDoAuth): AuthService {
  if (!nuvemDisponivel()) return criarAuthServiceLocal(dependencias);

  return criarAuthServiceNuvem({
    ...dependencias,
    provedor: criarLoginDoFirebase(),
    nuvem: criarNuvemDoFirestore(),
    sincronizacao: {
      pausar: (usuarioId) => pausarSincronizacao(dependencias.db, usuarioId),
      reiniciar: (usuarioId) => reiniciarSincronizacao(dependencias.db, usuarioId),
      retomar: (usuarioId) => {
        retomarSincronizacao(dependencias.db, usuarioId);
        // Agenda um ciclo, como depois de uma edição.
        avisarEdicaoLocal();
      },
    },
  });
}
