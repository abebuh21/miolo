/* eslint-disable @typescript-eslint/no-require-imports */
/**
 * A nuvem de verdade. O SDK só é carregado quando usado, como em `cliente.ts`. O teste usa um SDK
 * de mentira: o comportamento real se confere no aparelho.
 */
import type { QueryConstraint, QueryDocumentSnapshot } from 'firebase/firestore';

import { obterAuth, obterFirestore } from '@/lib/firebase/cliente';

import {
  DOCUMENTOS_POR_EXCLUSAO,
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
      const usuario = auth.currentUser;
      // Só chamam com conta da nuvem: ninguém aqui quer dizer que o SDK já saiu dela.
      if (!usuario) throw new ErroDaNuvem('auth/no-current-user');
      // O token guardado vale por até 1 h depois de a conta ser excluída em outro aparelho;
      // perguntar ao servidor evita regravar dados de uma conta que não existe mais.
      await comPrazo(usuario.reload());
      return usuario.uid;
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

    async apagarTudo(uid, antesDeApagar) {
      const db = await banco();
      const { collection, deleteDoc, doc, getDocsFromServer, limit, query, writeBatch } = sdk();
      const receitas = query(
        collection(db, 'usuarios', uid, 'receitas'),
        limit(DOCUMENTOS_POR_EXCLUSAO),
      );
      let avisado = false;
      const avisar = async () => {
        if (!avisado) await antesDeApagar?.();
        avisado = true;
      };

      for (;;) {
        const { docs } = await comPrazo(getDocsFromServer(receitas));
        if (docs.length === 0) break;
        await avisar();
        const lote = writeBatch(db);
        for (const documento of docs) lote.delete(documento.ref);
        await comPrazo(lote.commit());
      }
      await avisar();
      await comPrazo(deleteDoc(doc(db, 'usuarios', uid)));
    },
  };
}
