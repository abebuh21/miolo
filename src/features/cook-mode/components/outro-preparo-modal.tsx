import { ChefHat } from 'lucide-react-native';
import { useEffect } from 'react';

import { ConfirmModal } from '@/components/confirm-modal';

import { progressoDoPreparo } from '../active-state';
import { usePreparoAtivo } from '../use-active-prep';

type OutroPreparoModalProps = {
  visivel: boolean;
  /** Receita que a pessoa tentou começar. */
  receitaId: number;
  tituloDaReceita: string;
  onVoltarAoPreparo: () => void;
  onEncerrarEComecar: () => void;
  /** O botão voltar do Android: fecha o modal e não muda nada. */
  onFechar: () => void;
};

export function mensagemDoOutroPreparo(
  receitaAtiva: string,
  passo: number,
  total: number,
  receitaNova: string,
) {
  return `${receitaAtiva} está no passo ${passo} de ${total}. Volte a ele ou encerre para começar o ${receitaNova}.`;
}

/** Só existe um preparo por vez: com outra receita em andamento, pergunta o que fazer. */
export function OutroPreparoModal({
  visivel,
  receitaId,
  tituloDaReceita,
  onVoltarAoPreparo,
  onEncerrarEComecar,
  onFechar,
}: OutroPreparoModalProps) {
  const ativo = usePreparoAtivo();
  const aberto = visivel && ativo !== null && ativo.receitaId !== receitaId;

  // O preparo acabou por outro caminho (a receita mudou, a conta saiu): não há mais o que perguntar.
  useEffect(() => {
    if (visivel && !aberto) onFechar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visivel, aberto]);

  const { atual, total } = ativo ? progressoDoPreparo(ativo) : { atual: 0, total: 0 };

  return (
    <ConfirmModal
      visivel={aberto}
      Icone={ChefHat}
      titulo="Já tem um preparo em andamento"
      mensagem={mensagemDoOutroPreparo(ativo?.titulo ?? '', atual, total, tituloDaReceita)}
      rotuloConfirmar="Voltar ao preparo"
      rotuloCancelar="Encerrar e começar este"
      tomDaAcaoPrincipal="positivo"
      fecharAoTocarFora={false}
      onConfirmar={onVoltarAoPreparo}
      onCancelar={onEncerrarEComecar}
      onVoltar={onFechar}
    />
  );
}
