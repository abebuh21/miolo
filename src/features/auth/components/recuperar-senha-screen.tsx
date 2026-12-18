import { useState } from 'react';
import { AccessibilityInfo, StyleSheet, Text, View } from 'react-native';

import { Botao } from '@/components/form/botao';
import { CampoDeTexto } from '@/components/form/campo-de-texto';
import { registrarAviso } from '@/lib/log';
import { colors, radius, spacing, typography } from '@/theme';

import { useAuth } from '../auth-provider';
import { ErroDeConta } from '../errors';
import { validarEmail } from '../validation';
import { AuthShell } from './auth-shell';
import { voltarParaLogin } from './cadastro-screen';
import { MensagemDeErro } from './mensagem-de-erro';

/** A mesma resposta com o e-mail cadastrado ou não. */
const ENVIADO =
  'Se existir uma conta com esse e-mail, enviamos um link para criar uma nova senha.';

export function RecuperarSenhaScreen() {
  const { servico } = useAuth();
  const [email, setEmail] = useState('');
  const [erro, setErro] = useState<string>();
  const [erroGeral, setErroGeral] = useState<string | null>(null);
  const [enviado, setEnviado] = useState(false);
  const [carregando, setCarregando] = useState(false);

  const enviar = async () => {
    if (carregando) return;
    const encontrado = validarEmail(email) ?? undefined;
    setErro(encontrado);
    setErroGeral(null);
    setEnviado(false);
    if (encontrado) return;

    setCarregando(true);
    try {
      await servico.recuperarSenha?.(email);
      setEnviado(true);
      AccessibilityInfo.announceForAccessibility(ENVIADO);
    } catch (falha) {
      if (falha instanceof ErroDeConta) {
        setErroGeral(falha.message);
      } else {
        registrarAviso('Não foi possível enviar o link.', falha);
        setErroGeral('Não deu para enviar o link agora. Tente de novo em instantes.');
      }
    }
    setCarregando(false);
  };

  return (
    <AuthShell tom="recuperar" titulo="Recuperar senha" onVoltar={voltarParaLogin}>
      <Text style={styles.subtitulo}>
        Informe o e-mail da sua conta para receber um link de nova senha.
      </Text>

      <CampoDeTexto
        rotulo="E-mail"
        placeholder="voce@email.com"
        value={email}
        onChangeText={(texto) => {
          setEmail(texto);
          setEnviado(false);
        }}
        erro={erro}
        keyboardType="email-address"
        autoComplete="email"
        textContentType="emailAddress"
        returnKeyType="done"
        onSubmitEditing={enviar}
      />

      <MensagemDeErro mensagem={erroGeral} />
      {enviado ? (
        <View style={styles.resposta}>
          <Text style={styles.respostaTexto}>{ENVIADO}</Text>
        </View>
      ) : null}

      <Botao rotulo="Enviar link" onPress={enviar} carregando={carregando} />
    </AuthShell>
  );
}

const styles = StyleSheet.create({
  subtitulo: {
    ...typography.body,
    color: colors.textoSuave,
  },
  resposta: {
    padding: spacing.md,
    backgroundColor: colors.papel,
    borderWidth: 1.5,
    borderColor: colors.borda,
    borderRadius: radius.tile,
  },
  respostaTexto: {
    ...typography.fieldHint,
    color: colors.chocolate,
  },
});
