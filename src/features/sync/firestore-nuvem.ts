/* eslint-disable @typescript-eslint/no-require-imports */
/**
 * A nuvem de verdade. O SDK só é carregado quando usado, como em `cliente.ts`. Sem teste
 * automático: a verificação é no aparelho.
 */
import type { QueryConstraint, QueryDocumentSnapshot } from 'firebase/firestore';

import { obterAuth, obterFirestore } from '@/lib/firebase/cliente';

import {
  ErroDaNuvem,
  horarioDoTexto,
  TAMANHO_DA_PAGINA,
  textoDoHorario,
  type ArmazenamentoNaNuvem,
} from './nuvem';

/**
 * Sem internet o SDK não recusa uma gravação: ela fica esperando para sempre. Passado o prazo,
 * conta como sem conexão; se o envio ainda acontecer depois, o próximo ciclo só o repete.
 */
const PRAZO_MS = 20_000;

const sdk = () => require('firebase/firestore') as typeof import('firebase/firestore');

async function comPrazo<T>(promessa: Promise<T>): Promise<T> {
  let relogio: ReturnType<typeof setTimeout> | undefined;
  const estouro = new Promise<never>((_, rejeitar) => {
    relogio = setTimeout(() => rejeitar(new ErroDaNuvem('unavailable')), PRAZO_MS);
  });
  try {
    return await Promise.race([promessa, estouro]);
  } catch (erro) {
    // Só o código segue: a mensagem do SDK pode trazer o caminho, que tem o `uid`.
    const code = (erro as { code?: unknown }).code;
    throw new ErroDaNuvem(typeof code === 'string' ? code : 'desconhecido');
  } finally {
    clearTimeout(relogio);
  }
}

/** O Auth vem antes: o Firestore usa a sessão dele. */
async function banco() {
  await obterAuth();
  return obterFirestore();
}

export function criarNuvemDoFirestore(): ArmazenamentoNaNuvem {
  return {
    async uidLogado() {
      const auth = await obterAuth();
      await auth.authStateReady();
      return auth.currentUser?.uid ?? null;
    },

    async lerReceitas(uid, desde, proxima) {
      const db = await banco();
      const { collection, getDocsFromServer, limit, orderBy, query, startAfter, Timestamp, where } =
        sdk();
      const restricoes: QueryConstraint[] = [orderBy('servidorAtualizadoEm')];
      if (desde) {
        const { segundos, nanos } = horarioDoTexto(desde);
        restricoes.push(where('servidorAtualizadoEm', '>=', new Timestamp(segundos, nanos)));
      }
      if (proxima) restricoes.push(startAfter(proxima as QueryDocumentSnapshot));
      restricoes.push(limit(TAMANHO_DA_PAGINA));

      // `FromServer`: sem internet precisa falhar, e não devolver uma lista vazia do cache.
      const { docs } = await comPrazo(
        getDocsFromServer(query(collection(db, 'usuarios', uid, 'receitas'), ...restricoes)),
      );
      return {
        documentos: docs.map((documento) => {
          const { servidorAtualizadoEm: horario, ...dados } = documento.data();
          return {
            id: documento.id,
            dados,
            servidorAtualizadoEm:
              horario instanceof Timestamp
                ? textoDoHorario(horario.seconds, horario.nanoseconds)
                : null,
          };
        }),
        proxima: docs.length === TAMANHO_DA_PAGINA ? docs[docs.length - 1] : null,
      };
    },

    async lerPessoa(uid) {
      const db = await banco();
      const { doc, getDocFromServer } = sdk();
      const documento = await comPrazo(getDocFromServer(doc(db, 'usuarios', uid)));
      return documento.exists() ? documento.data() : null;
    },

    async gravarPessoa(uid, pessoa) {
      const db = await banco();
      const { doc, setDoc } = sdk();
      await comPrazo(setDoc(doc(db, 'usuarios', uid), pessoa));
    },

    async gravarLote(uid, itens) {
      const db = await banco();
      const { doc, serverTimestamp, writeBatch } = sdk();
      const lote = writeBatch(db);
      for (const { uuid, documento } of itens) {
        // Sem `merge`: a marca precisa substituir a receita inteira.
        lote.set(doc(db, 'usuarios', uid, 'receitas', uuid), {
          ...documento,
          servidorAtualizadoEm: serverTimestamp(),
        });
      }
      await comPrazo(lote.commit());
    },
  };
}
