import { router } from 'expo-router';
import { useRef, useState, type ComponentRef } from 'react';
import { StyleSheet, TextInput } from 'react-native';

import { useToast } from '@/components/toast';
import { Botao } from '@/components/form/botao';
import { CampoDeTexto } from '@/components/form/campo-de-texto';
import { Pagina } from '@/components/pagina';
import { useAuth } from '@/features/auth/auth-provider';
import { MensagemDeErro } from '@/features/auth/components/mensagem-de-erro';
import { ErroDeConta } from '@/features/auth/errors';
import {
  SENHA_MIN,
  validarTrocaDeSenha,
  type CamposDaSenha,
  type ErrosDeCampo,
} from '@/features/auth/validation';
import { registrarAviso } from '@/lib/log';
import { spacing } from '@/theme';

export function ChangePasswordScreen() {
  const { alterarSenha } = useAuth();
  const mostrarAviso = useToast();
  const [senhaAtual, setSenhaAtual] = useState('');
  const [novaSenha, setNovaSenha] = useState('');
  const [confirmacao, setConfirmacao] = useState('');
  const [erros, setErros] = useState<ErrosDeCampo<CamposDaSenha>>({});
  const [erroGeral, setErroGeral] = useState<string | null>(null);
  const [salvando, setSalvando] = useState(false);
  const campoNova = useRef<ComponentRef<typeof TextInput>>(null);
  const campoConfirmacao = useRef<ComponentRef<typeof TextInput>>(null);

  const salvar = async () => {
    if (salvando) return;
    const entrada = { senhaAtual, novaSenha, confirmacao };
    const encontrados = validarTrocaDeSenha(entrada);
    setErros(encontrados);
    setErroGeral(null);
    if (Object.keys(encontrados).length > 0) return;

    setSalvando(true);
    try {
      await alterarSenha(entrada);
      mostrarAviso('Senha alterada');
      router.back();
    } catch (erro) {
      if (erro instanceof ErroDeConta && erro.detalhes.campos) {
        setErros(erro.detalhes.campos);
      } else if (erro instanceof ErroDeConta) {
        setErroGeral(erro.message);
      } else {
        registrarAviso('Não foi possível alterar a senha.', erro);
        setErroGeral('Não deu para alterar a senha agora. Tente de novo em instantes.');
      }
      setSalvando(false);
    }
  };

  return (
    <Pagina titulo="Alterar senha">
      <CampoDeTexto
        rotulo="Senha atual"
        value={senhaAtual}
        onChangeText={setSenhaAtual}
        erro={erros.senhaAtual}
        senha
        autoComplete="current-password"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => campoNova.current?.focus()}
      />
      <CampoDeTexto
        ref={campoNova}
        rotulo="Nova senha"
        dica={`Mínimo de ${SENHA_MIN} caracteres`}
        value={novaSenha}
        onChangeText={setNovaSenha}
        erro={erros.novaSenha}
        senha
        autoComplete="new-password"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => campoConfirmacao.current?.focus()}
      />
      <CampoDeTexto
        ref={campoConfirmacao}
        rotulo="Confirmar nova senha"
        value={confirmacao}
        onChangeText={setConfirmacao}
        erro={erros.confirmacao}
        senha
        autoComplete="new-password"
        returnKeyType="done"
        onSubmitEditing={salvar}
      />
      <MensagemDeErro mensagem={erroGeral} />
      <Botao
        rotulo="Salvar nova senha"
        onPress={salvar}
        carregando={salvando}
        style={styles.botao}
      />
    </Pagina>
  );
}

const styles = StyleSheet.create({
  botao: {
    marginTop: spacing.sm,
  },
});
