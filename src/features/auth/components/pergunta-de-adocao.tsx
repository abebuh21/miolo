import { useSQLiteContext } from 'expo-sqlite';
import { BookOpen } from 'lucide-react-native';
import { useEffect, useState } from 'react';

import { ConfirmModal } from '@/components/confirm-modal';
import { useToast } from '@/components/toast';
import { avisarMudancaDeReceitas } from '@/features/recipes/recipes-changes';
import { registrarAviso } from '@/lib/log';

import { receitasAOferecer, responderAdocao } from '../adocao';
import { useAuth } from '../auth-provider';

/** Depois de entrar na conta da nuvem: levar as receitas criadas sem conta? */
export function PerguntaDeAdocao() {
  const db = useSQLiteContext();
  const { usuario, naNuvem } = useAuth();
  const mostrarAviso = useToast();
  const usuarioId = usuario?.id;
  const [pergunta, setPergunta] = useState<{ usuarioId: number; total: number } | null>(null);
  const [ocupado, setOcupado] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    if (!naNuvem || usuarioId === undefined) return;
    let cancelado = false;
    receitasAOferecer(db, usuarioId)
      .then((total) => {
        if (cancelado) return;
        setErro(null);
        setPergunta(total > 0 ? { usuarioId, total } : null);
      })
      .catch((falha) => registrarAviso('Não foi possível procurar receitas sem conta.', falha));
    return () => {
      cancelado = true;
    };
  }, [db, naNuvem, usuarioId]);

  const responder = async (levar: boolean) => {
    if (!pergunta || ocupado) return;
    setOcupado(true);
    setErro(null);
    try {
      await responderAdocao(db, pergunta.usuarioId, levar);
      setPergunta(null);
      if (levar) {
        avisarMudancaDeReceitas();
        mostrarAviso('Receitas levadas para a conta');
      }
    } catch (falha) {
      registrarAviso('Não foi possível guardar a resposta sobre as receitas.', falha);
      setErro('Não deu para fazer isso agora. Tente de novo.');
    }
    setOcupado(false);
  };

  const total = pergunta?.total ?? 0;

  return (
    <ConfirmModal
      visivel={pergunta !== null && pergunta.usuarioId === usuarioId}
      Icone={BookOpen}
      tomDaAcaoPrincipal="positivo"
      titulo="Levar suas receitas para a conta?"
      mensagem={
        total === 1
          ? 'Você tem 1 receita neste aparelho, criada sem conta. Quer levá-la para a sua conta?'
          : `Você tem ${total} receitas neste aparelho, criadas sem conta. Quer levá-las para a sua conta?`
      }
      rotuloConfirmar="Levar para a conta"
      rotuloCancelar="Deixar só no aparelho"
      onConfirmar={() => responder(true)}
      onCancelar={() => responder(false)}
      // O voltar do Android só adia: a pergunta reaparece na próxima abertura.
      onVoltar={() => setPergunta(null)}
      fecharAoTocarFora={false}
      ocupado={ocupado}
      erro={erro}
    />
  );
}
