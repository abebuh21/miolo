import { router } from 'expo-router';
import { KeyRound } from 'lucide-react-native';
import { useRef, useState, type ComponentRef } from 'react';
import { Pressable, StyleSheet, Text, View, TextInput } from 'react-native';

import { ConfirmModal } from '@/components/confirm-modal';
import { Botao } from '@/components/form/botao';
import { CampoDeTexto } from '@/components/form/campo-de-texto';
import { LinksLegais } from '@/features/legal/components/links-legais';
import { registrarAviso } from '@/lib/log';
import { colors, spacing, typography } from '@/theme';

import { useAuth } from '../auth-provider';
import { ErroDeConta } from '../errors';
import { validarLogin, type CamposDoLogin, type ErrosDeCampo } from '../validation';
import { AuthShell } from './auth-shell';
import { MensagemDeErro } from './mensagem-de-erro';

export function LoginScreen() {
  const { entrar, continuarSemConta, naNuvem } = useAuth();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erros, setErros] = useState<ErrosDeCampo<CamposDoLogin>>({});
  const [erroGeral, setErroGeral] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(false);
  const [aviso, setAviso] = useState(false);
  const campoSenha = useRef<ComponentRef<typeof TextInput>>(null);

  const enviar = async () => {
    if (carregando) return;
    const encontrados = validarLogin({ email, senha });
    setErros(encontrados);
    setErroGeral(null);
    if (Object.keys(encontrados).length > 0) return;

    setCarregando(true);
    try {
      await entrar({ email, senha });
    } catch (erro) {
      if (erro instanceof ErroDeConta) {
        setErroGeral(erro.message);
      } else {
        registrarAviso('Não foi possível entrar.', erro);
        setErroGeral('Não deu para entrar agora. Tente de novo em instantes.');
      }
      setCarregando(false);
    }
  };

  const seguirSemConta = async () => {
    try {
      await continuarSemConta();
    } catch (erro) {
      registrarAviso('Não foi possível continuar sem conta.', erro);
      setErroGeral('Não deu para continuar agora. Tente de novo em instantes.');
    }
  };

  return (
    <AuthShell tom="morango">
      <View style={styles.titulos}>
        <Text role="heading" style={styles.titulo}>
          Bem-vindo de volta!
        </Text>
        <Text style={styles.subtitulo}>Entre para ter suas receitas sempre à mão.</Text>
      </View>

      <CampoDeTexto
        rotulo="E-mail"
        placeholder="voce@email.com"
        value={email}
        onChangeText={setEmail}
        erro={erros.email}
        keyboardType="email-address"
        autoComplete="email"
        textContentType="emailAddress"
        returnKeyType="next"
        onSubmitEditing={() => campoSenha.current?.focus()}
        submitBehavior="submit"
      />
      <View style={styles.senha}>
        <CampoDeTexto
          ref={campoSenha}
          rotulo="Senha"
          placeholder="Sua senha"
          value={senha}
          onChangeText={setSenha}
          erro={erros.senha}
          senha
          autoComplete="current-password"
          textContentType="password"
          returnKeyType="done"
          onSubmitEditing={enviar}
        />
        <Pressable
          accessibilityRole="link"
          accessibilityLabel={naNuvem ? 'Esqueci a senha' : 'Esqueci minha senha'}
          onPress={() => (naNuvem ? router.push('/recuperar-senha') : setAviso(true))}
          style={styles.esqueci}>
          <Text style={styles.link}>{naNuvem ? 'Esqueci a senha' : 'Esqueci minha senha'}</Text>
        </Pressable>
      </View>

      <MensagemDeErro mensagem={erroGeral} />

      <Botao rotulo="Entrar" onPress={enviar} carregando={carregando} />

      <View style={styles.semConta}>
        <Botao rotulo="Continuar sem conta" variante="secundario" onPress={seguirSemConta} />
        <Text style={styles.nota}>
          Seu caderno fica só neste aparelho. Dá para criar a conta depois.
        </Text>
      </View>

      <View style={styles.rodape}>
        <Text style={styles.rodapeTexto}>Ainda não tem conta?</Text>
        <Pressable
          accessibilityRole="link"
          accessibilityLabel="Criar conta"
          onPress={() => router.push('/cadastro')}
          style={styles.alvoDoLink}>
          <Text style={styles.link}>Criar conta</Text>
        </Pressable>
      </View>

      <LinksLegais />

      <ConfirmModal
        visivel={aviso}
        Icone={KeyRound}
        tomDaAcaoPrincipal="positivo"
        titulo="Não dá para recuperar a senha"
        mensagem="Sua conta fica só neste aparelho, então o Miolo não consegue enviar um e-mail para redefinir a senha. Se você não lembra dela, crie uma conta nova."
        rotuloConfirmar="Criar conta nova"
        rotuloCancelar="Entendi"
        onConfirmar={() => {
          setAviso(false);
          router.push('/cadastro');
        }}
        onCancelar={() => setAviso(false)}
      />
    </AuthShell>
  );
}

const styles = StyleSheet.create({
  titulos: {
    gap: spacing.xs,
  },
  titulo: {
    ...typography.title,
    fontSize: 28,
    lineHeight: 36,
    color: colors.chocolate,
  },
  subtitulo: {
    ...typography.body,
    color: colors.textoSuave,
  },
  senha: {
    gap: spacing.xs,
  },
  esqueci: {
    alignSelf: 'flex-end',
    minHeight: 44,
    justifyContent: 'center',
  },
  link: {
    ...typography.tab,
    fontSize: 15,
    color: colors.morangoDoce,
  },
  semConta: {
    gap: spacing.sm,
  },
  nota: {
    ...typography.fieldHint,
    textAlign: 'center',
    color: colors.textoSuave,
  },
  rodape: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    columnGap: spacing.sm,
  },
  rodapeTexto: {
    ...typography.body,
    color: colors.textoMedio,
  },
  alvoDoLink: {
    minHeight: 44,
    justifyContent: 'center',
  },
});
