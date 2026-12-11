import { LogOut } from 'lucide-react-native';

import { ConfirmModal } from '@/components/confirm-modal';

type ExitModalProps = {
  visivel: boolean;
  atual: number;
  total: number;
  onContinuar: () => void;
  onSair: () => void;
};

/** RF19: pede confirmação antes de descartar o progresso do preparo. */
export function ExitModal({ visivel, atual, total, onContinuar, onSair }: ExitModalProps) {
  return (
    <ConfirmModal
      visivel={visivel}
      Icone={LogOut}
      titulo="Sair do preparo?"
      mensagem={`Você está no passo ${atual} de ${total}. Se sair agora, o progresso e o timer em andamento serão descartados.`}
      rotuloConfirmar="Continuar preparando"
      rotuloCancelar="Sair do preparo"
      tomDaAcaoPrincipal="positivo"
      fecharAoTocarFora={false}
      onConfirmar={onContinuar}
      onCancelar={onSair}
      onVoltar={onContinuar}
    />
  );
}
