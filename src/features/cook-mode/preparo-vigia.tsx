import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useEffect } from 'react';

import { useToast } from '@/components/toast';
import { obterReceita } from '@/db/recipes-repository';
import { useAuth } from '@/features/auth/auth-provider';
import { aoMudarReceitas } from '@/features/recipes/recipes-changes';
import { registrarAviso } from '@/lib/log';

import { encerrarPreparo, obterPreparo } from './active-prep';
import { avisoPorMudancaNaReceita } from './active-state';

/**
 * Fica no layout raiz e encerra o preparo quando ele deixa de fazer sentido: a receita foi editada,
 * apagada ou foi para a lixeira, ou a pessoa saiu da conta. Não renderiza nada.
 */
export function PreparoVigia() {
  const db = useSQLiteContext();
  const { sessao, usuarioId } = useAuth();
  const mostrarAviso = useToast();
  const temSessao = sessao !== null;

  // Sair da conta ou excluí-la não deixa um preparo para trás.
  useEffect(() => {
    if (!temSessao) encerrarPreparo();
  }, [temSessao]);

  const conferir = useCallback(async () => {
    const atual = obterPreparo();
    if (!atual) return;

    try {
      const receita = await obterReceita(db, usuarioId, atual.receitaId);
      // A leitura é assíncrona: o preparo pode ter acabado ou trocado enquanto ela rodava.
      const agora = obterPreparo();
      if (!agora || agora.receitaId !== atual.receitaId) return;

      const aviso = avisoPorMudancaNaReceita(agora, receita);
      if (!aviso) return;
      encerrarPreparo();
      mostrarAviso(aviso);
    } catch (erro) {
      registrarAviso('Não foi possível conferir a receita do preparo.', erro);
    }
  }, [db, usuarioId, mostrarAviso]);

  // As mudanças em receitas (formulário, lixeira, sincronização) já avisam por aqui: não há consulta periódica.
  useEffect(() => aoMudarReceitas(() => void conferir()), [conferir]);

  return null;
}
