import { router } from 'expo-router';
import { Camera, ImageIcon, ImageOff } from 'lucide-react-native';
import { useState } from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';

import { AvatarPlaceholder } from '@/components/avatar-placeholder';
import { ConfirmModal } from '@/components/confirm-modal';
import { Botao } from '@/components/form/botao';
import { CampoDeTexto } from '@/components/form/campo-de-texto';
import { FolhaDeAcoes } from '@/components/folha-de-acoes';
import { Pagina } from '@/components/pagina';
import { useToast } from '@/components/toast';
import { useAuth } from '@/features/auth/auth-provider';
import { MensagemDeErro } from '@/features/auth/components/mensagem-de-erro';
import { ErroDeConta } from '@/features/auth/errors';
import { guardarFotoDePerfil } from '@/features/auth/profile-photo';
import { validarPerfil, type CamposDoPerfil, type ErrosDeCampo } from '@/features/auth/validation';
import { registrarAviso } from '@/lib/log';
import { colors, spacing, typography } from '@/theme';

import { escolherFoto } from '../pick-photo';

export function EditProfileScreen() {
  const { usuario, atualizarPerfil } = useAuth();
  const mostrarAviso = useToast();
  const [nome, setNome] = useState(usuario?.nome ?? '');
  // Foto ainda não gravada: só vai para a pasta do app quando a pessoa salvar.
  const [foto, setFoto] = useState<{ uri: string | null; nova: boolean }>({
    uri: usuario?.fotoUri ?? null,
    nova: false,
  });
  const [erros, setErros] = useState<ErrosDeCampo<CamposDoPerfil>>({});
  const [erroGeral, setErroGeral] = useState<string | null>(null);
  const [salvando, setSalvando] = useState(false);
  const [escolhendo, setEscolhendo] = useState(false);
  const [semPermissao, setSemPermissao] = useState<'galeria' | 'camera' | null>(null);

  if (!usuario) return null;

  const trazer = async (origem: 'galeria' | 'camera') => {
    setEscolhendo(false);
    try {
      const resultado = await escolherFoto(origem);
      if (resultado.tipo === 'escolhida') setFoto({ uri: resultado.uri, nova: true });
      else if (resultado.tipo === 'sem-permissao') setSemPermissao(origem);
    } catch (erro) {
      registrarAviso('Não foi possível escolher a foto.', erro);
      setErroGeral('Não deu para abrir as fotos agora. Tente de novo em instantes.');
    }
  };

  const salvar = async () => {
    if (salvando) return;
    const encontrados = validarPerfil({ nome });
    setErros(encontrados);
    setErroGeral(null);
    if (Object.keys(encontrados).length > 0) return;

    setSalvando(true);
    try {
      const fotoUri = foto.nova && foto.uri ? guardarFotoDePerfil(foto.uri, usuario.id) : foto.uri;
      await atualizarPerfil({ nome, fotoUri });
      mostrarAviso('Perfil salvo');
      router.back();
    } catch (erro) {
      if (erro instanceof ErroDeConta && erro.detalhes.campos) {
        setErros(erro.detalhes.campos);
      } else {
        registrarAviso('Não foi possível salvar o perfil.', erro);
        setErroGeral('Não deu para salvar o perfil agora. Tente de novo em instantes.');
      }
      setSalvando(false);
    }
  };

  const acoes = [
    { rotulo: 'Tirar foto', Icone: Camera, aoTocar: () => trazer('camera') },
    { rotulo: 'Escolher da galeria', Icone: ImageIcon, aoTocar: () => trazer('galeria') },
    ...(foto.uri
      ? [
          {
            rotulo: 'Remover foto',
            Icone: ImageOff,
            destrutiva: true,
            aoTocar: () => {
              setFoto({ uri: null, nova: false });
              setEscolhendo(false);
            },
          },
        ]
      : []),
  ];

  const recurso = semPermissao === 'camera' ? 'a câmera' : 'as suas fotos';

  return (
    <Pagina titulo="Editar perfil">
      <View style={styles.centro}>
        <AvatarPlaceholder nome={nome || usuario.nome} fotoUri={foto.uri} tamanho={116} />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Alterar foto"
          accessibilityHint="Abre as opções para tirar, escolher ou remover a foto"
          onPress={() => setEscolhendo(true)}
          style={styles.alterarFoto}>
          <Text style={styles.alterarFotoTexto}>Alterar foto</Text>
        </Pressable>
      </View>

      <CampoDeTexto
        rotulo="Nome"
        value={nome}
        onChangeText={setNome}
        erro={erros.nome}
        autoCapitalize="words"
        autoComplete="name"
        maxLength={60}
        returnKeyType="done"
        onSubmitEditing={salvar}
      />
      <CampoDeTexto
        rotulo="E-mail"
        value={usuario.email}
        somenteLeitura
        dica="O e-mail é o seu acesso e não pode ser alterado aqui."
      />

      <MensagemDeErro mensagem={erroGeral} />
      <Botao rotulo="Salvar perfil" onPress={salvar} carregando={salvando} />

      <FolhaDeAcoes
        visivel={escolhendo}
        titulo="Foto de perfil"
        acoes={acoes}
        onFechar={() => setEscolhendo(false)}
      />
      <ConfirmModal
        visivel={semPermissao !== null}
        Icone={Camera}
        tomDaAcaoPrincipal="positivo"
        titulo="Sem acesso"
        mensagem={`Para usar ${recurso} como foto, o Miolo precisa de permissão. Você pode liberar nas configurações do aparelho.`}
        rotuloConfirmar="Abrir configurações"
        rotuloCancelar="Agora não"
        onConfirmar={() => {
          setSemPermissao(null);
          Linking.openSettings().catch(() => {});
        }}
        onCancelar={() => setSemPermissao(null)}
      />
    </Pagina>
  );
}

const styles = StyleSheet.create({
  centro: {
    alignItems: 'center',
    gap: spacing.xs,
  },
  alterarFoto: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  alterarFotoTexto: {
    ...typography.tab,
    fontSize: 15,
    color: colors.morangoDoce,
  },
});
