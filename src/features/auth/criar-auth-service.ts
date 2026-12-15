import { nuvemDisponivel } from '@/lib/firebase/config';

import { criarAuthServiceLocal, type AuthService, type DependenciasDoAuth } from './auth-service';
import { criarAuthServiceNuvem } from './auth-service-nuvem';
import { criarLoginDoFirebase } from './firebase-login';

/** O único lugar que escolhe entre a conta na nuvem e a local. */
export function criarAuthService(dependencias: DependenciasDoAuth): AuthService {
  return nuvemDisponivel()
    ? criarAuthServiceNuvem({ ...dependencias, provedor: criarLoginDoFirebase() })
    : criarAuthServiceLocal(dependencias);
}
