import { UserX } from 'lucide-react-native';
import { useState } from 'react';

import { ConfirmModal } from '@/components/confirm-modal';
import { CampoDeTexto } from '@/components/form/campo-de-texto';
import { useAuth } from '@/features/auth/auth-provider';
import { ErroDeConta } from '@/features/auth/errors';
import { registrarAviso } from '@/lib/log';

type Props = {
  visivel: boolean;
  onCancelar: () => void;
  onExcluir: (senha: string) => Promise<void>;
};

/** Confirmação forte: diz o que será perdido e pede a senha. */
export function DeleteAccountModal({ visivel, onCancelar, onExcluir }: Props) {
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState<string | null>(null);
  const [ocupado, setOcupado] = useState(false);
  const { naNuvem } = useAuth();

  const cancelar = () => {
    setSenha('');
    setErro(null);
    onCancelar();
  };

  const confirmar = async () => {
    if (ocupado) return;
    if (!senha) {
      setErro('Digite sua senha para confirmar.');
      return;
    }
    setOcupado(true);
    setErro(null);
    try {
      await onExcluir(senha);
    } catch (falha) {
      registrarAviso('Não foi possível excluir a conta.', falha);
      setErro(
        falha instanceof ErroDeConta
          ? falha.message
          : 'Não deu para excluir a conta agora. Tente de novo em instantes.',
      );
      setOcupado(false);
    }
  };

  return (
    <ConfirmModal
      visivel={visivel}
      Icone={UserX}
      titulo="Excluir sua conta?"
      mensagem={`Isso apaga sua conta, todas as suas receitas, a lixeira e sua foto de perfil${
        naNuvem ? ', inclusive a cópia na nuvem' : ''
      }. Não dá para desfazer.`}
      rotuloConfirmar="Excluir minha conta"
      rotuloCancelar="Cancelar"
      onConfirmar={confirmar}
      onCancelar={cancelar}
      ocupado={ocupado}
      erro={erro}
      fecharAoTocarFora={false}>
      <CampoDeTexto
        rotulo="Sua senha"
        value={senha}
        onChangeText={(texto) => {
          setSenha(texto);
          setErro(null);
        }}
        senha
        autoComplete="current-password"
        returnKeyType="done"
        onSubmitEditing={confirmar}
        style={{ alignSelf: 'stretch' }}
      />
    </ConfirmModal>
  );
}
