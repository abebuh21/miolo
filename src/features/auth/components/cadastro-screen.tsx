import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Check } from 'lucide-react-native';
import { useRef, useState, type ComponentRef } from 'react';
import { Pressable, StyleSheet, Text, View, TextInput } from 'react-native';

import { Botao } from '@/components/form/botao';
import { CampoDeTexto } from '@/components/form/campo-de-texto';
import { LinksLegais } from '@/features/legal/components/links-legais';
import { registrarAviso } from '@/lib/log';
import { colors, spacing, typography } from '@/theme';

import { useAuth } from '../auth-provider';
import { ErroDeConta } from '../errors';
import {
  SENHA_MIN,
  validarCadastro,
  type CamposDoCadastro,
  type ErrosDeCampo,
} from '../validation';
import { AuthShell } from './auth-shell';
import { MensagemDeErro } from './mensagem-de-erro';

export function voltarParaLogin() {
  if (router.canGoBack()) router.back();
  else router.replace('/login');
}

export function CadastroScreen() {
  const { cadastrar, naNuvem } = useAuth();
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmacao, setConfirmacao] = useState('');
  const [aceitouTermos, setAceitouTermos] = useState(false);
  const [erros, setErros] = useState<ErrosDeCampo<CamposDoCadastro>>({});
  const [erroGeral, setErroGeral] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(false);
  const campoEmail = useRef<ComponentRef<typeof TextInput>>(null);
  const campoSenha = useRef<ComponentRef<typeof TextInput>>(null);
  const campoConfirmacao = useRef<ComponentRef<typeof TextInput>>(null);

  const enviar = async () => {
    if (carregando) return;
    const entrada = { nome, email, senha, confirmacao, aceitouTermos };
    const encontrados = validarCadastro(entrada);
    setErros(encontrados);
    setErroGeral(null);
    if (Object.keys(encontrados).length > 0) return;

    setCarregando(true);
    try {
      await cadastrar(entrada);
    } catch (erro) {
      if (erro instanceof ErroDeConta && erro.detalhes.campos) {
        setErros(erro.detalhes.campos);
      } else if (erro instanceof ErroDeConta) {
        setErroGeral(erro.message);
      } else {
        registrarAviso('Não foi possível criar a conta.', erro);
        setErroGeral('Não deu para criar a conta agora. Tente de novo em instantes.');
      }
      setCarregando(false);
    }
  };

  const alternarAceite = () => setAceitouTermos((atual) => !atual);

  return (
    <AuthShell tom="folha" titulo="Criar conta" onVoltar={voltarParaLogin}>
      <Text style={styles.subtitulo}>
        Leva menos de um minuto e guarda seu caderno com carinho.
      </Text>

      <CampoDeTexto
        rotulo="Nome"
        placeholder="Como podemos te chamar?"
        value={nome}
        onChangeText={setNome}
        erro={erros.nome}
        autoCapitalize="words"
        autoComplete="name"
        textContentType="name"
        maxLength={60}
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => campoEmail.current?.focus()}
      />
      <CampoDeTexto
        ref={campoEmail}
        rotulo="E-mail"
        placeholder="voce@email.com"
        value={email}
        onChangeText={setEmail}
        erro={erros.email}
        keyboardType="email-address"
        autoComplete="email"
        textContentType="emailAddress"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => campoSenha.current?.focus()}
      />
      <CampoDeTexto
        ref={campoSenha}
        rotulo="Senha"
        placeholder="Crie uma senha"
        dica={`Mínimo de ${SENHA_MIN} caracteres`}
        value={senha}
        onChangeText={setSenha}
        erro={erros.senha}
        senha
        autoComplete="new-password"
        textContentType="newPassword"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => campoConfirmacao.current?.focus()}
      />
      <CampoDeTexto
        ref={campoConfirmacao}
        rotulo="Confirmar senha"
        placeholder="Digite a senha de novo"
        value={confirmacao}
        onChangeText={setConfirmacao}
        erro={erros.confirmacao}
        senha
        autoComplete="new-password"
        textContentType="newPassword"
        returnKeyType="done"
        onSubmitEditing={enviar}
      />

      <View style={styles.termos}>
        <Pressable
          accessibilityRole="checkbox"
          accessibilityState={{ checked: aceitouTermos }}
          accessibilityLabel="Li e aceito os Termos de uso e a Política de privacidade"
          onPress={alternarAceite}
          style={styles.alvoDaCaixa}>
          <View style={[styles.caixa, aceitouTermos && styles.caixaMarcada]} aria-hidden>
            {aceitouTermos && <Check size={16} strokeWidth={3.5} color={colors.papel} />}
          </View>
        </Pressable>
        {/* Uma frase só, como no protótipo: os links ficam dentro do texto e quebram com ele. */}
        <Text style={styles.termosTexto} onPress={alternarAceite}>
          Li e aceito os{' '}
          <Text
            accessibilityRole="link"
            accessibilityLabel="Termos de uso"
            onPress={() => router.push('/termos')}
            style={styles.destaque}>
            Termos de uso
          </Text>{' '}
          e a{' '}
          <Text
            accessibilityRole="link"
            accessibilityLabel="Política de privacidade"
            onPress={() => router.push('/privacidade')}
            style={styles.destaque}>
            Política de privacidade
          </Text>
          .
        </Text>
      </View>

      {naNuvem ? (
        <Text style={styles.nota}>Para criar a conta você precisa estar online.</Text>
      ) : null}

      <MensagemDeErro mensagem={erroGeral} />

      <Botao
        rotulo="Criar conta"
        onPress={enviar}
        carregando={carregando}
        desabilitado={!aceitouTermos}
        dica={aceitouTermos ? undefined : 'Aceite os termos para continuar'}
      />

      <View style={styles.rodape}>
        <Text style={styles.rodapeTexto}>Já tem conta?</Text>
        <Pressable
          accessibilityRole="link"
          accessibilityLabel="Entrar"
          onPress={voltarParaLogin}
          style={styles.alvoDoLink}>
          <Text style={styles.link}>Entrar</Text>
        </Pressable>
      </View>

      <LinksLegais />

      <Image
        source={require('@/assets/auth/assinatura.svg')}
        style={styles.assinatura}
        contentFit="contain"
        accessibilityLabel="Miolo. Receitas para assar hoje"
      />
    </AuthShell>
  );
}

const styles = StyleSheet.create({
  subtitulo: {
    ...typography.body,
    color: colors.textoSuave,
  },
  nota: {
    ...typography.fieldHint,
    color: colors.textoSuave,
  },
  termos: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 2,
  },
  alvoDaCaixa: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  caixa: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.chocolate,
    borderRadius: 7,
    backgroundColor: colors.papel,
  },
  caixaMarcada: {
    backgroundColor: colors.morangoDoce,
    borderColor: colors.morangoDoce,
  },
  // Protótipo: 14 SemiBold, entrelinha de 21, em chocolate, com os links em vermelho. O respiro
  // de cima alinha a primeira linha ao centro da caixa de 44 px de toque.
  termosTexto: {
    ...typography.fieldHint,
    flex: 1,
    paddingTop: 11,
    fontSize: 14,
    lineHeight: 21,
    color: colors.chocolate,
  },
  destaque: {
    color: colors.morangoDoce,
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
  link: {
    ...typography.tab,
    fontSize: 15,
    color: colors.morangoDoce,
  },
  assinatura: {
    width: '100%',
    height: 56,
  },
});
