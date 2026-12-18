import { router } from 'expo-router';
import { ChevronRight, FileText, LogOut, ShieldCheck, Trash2, UserX } from 'lucide-react-native';
import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { AvatarPlaceholder } from '@/components/avatar-placeholder';
import { ConfirmModal } from '@/components/confirm-modal';
import { Botao } from '@/components/form/botao';
import { Pagina } from '@/components/pagina';
import { useAuth } from '@/features/auth/auth-provider';
import { CopiaNaNuvem } from '@/features/sync/components/copia-na-nuvem';
import { colors, radius, spacing, typography } from '@/theme';

import { useContagem } from '../use-contagem';
import { AvisoDeEmail } from './aviso-de-email';
import { DeleteAccountModal } from './delete-account-modal';

function Numero({ valor, rotulo }: { valor: number | undefined; rotulo: string }) {
  return (
    <View style={styles.numero} accessible accessibilityLabel={`${valor ?? 0} ${rotulo}`}>
      <Text style={styles.numeroValor}>{valor ?? '–'}</Text>
      <Text style={styles.numeroRotulo}>{rotulo}</Text>
    </View>
  );
}

function Linha({
  Icone,
  rotulo,
  detalhe,
  contador,
  destrutiva,
  link,
  onPress,
}: {
  Icone: typeof Trash2;
  rotulo: string;
  detalhe?: string;
  contador?: number;
  destrutiva?: boolean;
  /** Abre um texto, em vez de fazer uma ação. */
  link?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole={link ? 'link' : 'button'}
      accessibilityLabel={
        contador ? `${rotulo}, ${contador} ${contador === 1 ? 'receita' : 'receitas'}` : rotulo
      }
      accessibilityHint={detalhe}
      onPress={onPress}
      style={({ pressed }) => [styles.linha, pressed && styles.linhaPressionada]}>
      <View style={styles.linhaIcone} aria-hidden>
        <Icone size={20} strokeWidth={2.5} color={colors.morangoDoce} />
      </View>
      <View style={styles.linhaTextos}>
        <Text style={[styles.linhaRotulo, destrutiva && styles.destrutivo]}>{rotulo}</Text>
        {detalhe ? <Text style={styles.linhaDetalhe}>{detalhe}</Text> : null}
      </View>
      {contador ? (
        <View style={styles.contador} aria-hidden>
          <Text style={styles.contadorTexto}>{contador}</Text>
        </View>
      ) : null}
      {!destrutiva && <ChevronRight size={20} color={colors.textoSuave} aria-hidden />}
    </Pressable>
  );
}

function TextosLegais() {
  return (
    <View style={styles.cartao}>
      <Linha Icone={FileText} rotulo="Termos de uso" link onPress={() => router.push('/termos')} />
      <Linha
        Icone={ShieldCheck}
        rotulo="Política de privacidade"
        link
        onPress={() => router.push('/privacidade')}
      />
    </View>
  );
}

export function ProfileScreen() {
  const { usuario, sair, excluirConta, naNuvem } = useAuth();
  const { contagem, falhou } = useContagem();
  const [confirmandoSaida, setConfirmandoSaida] = useState(false);
  const [excluindo, setExcluindo] = useState(false);

  const irParaLixeira = () => router.push('/lixeira');

  const confirmarSaida = async () => {
    setConfirmandoSaida(false);
    await sair();
  };

  if (!usuario) {
    return (
      <Pagina titulo="Meu perfil" emAba>
        <View style={[styles.cartao, styles.convite]}>
          <View style={[styles.centro, styles.centroDoConvite]}>
            <AvatarPlaceholder tamanho={96} />
            <Text role="heading" style={[styles.nome, styles.nomeDoConvite]}>
              Você está sem conta
            </Text>
            <Text style={styles.email}>
              Suas receitas ficam só neste aparelho. Entre ou crie uma conta para ter um perfil e
              manter o caderno organizado por pessoa.
            </Text>
          </View>
          <Botao rotulo="Entrar ou criar conta" onPress={sair} />
        </View>
        <View style={styles.cartao}>
          <Linha
            Icone={Trash2}
            rotulo="Lixeira"
            detalhe="Receitas excluídas ficam 30 dias"
            contador={contagem?.naLixeira}
            onPress={irParaLixeira}
          />
        </View>
        <TextosLegais />
      </Pagina>
    );
  }

  return (
    <Pagina titulo="Meu perfil" emAba>
      <View style={styles.centro}>
        <AvatarPlaceholder nome={usuario.nome} fotoUri={usuario.fotoUri} tamanho={116} />
        <Text role="heading" style={styles.nome}>
          {usuario.nome}
        </Text>
        <Text style={styles.email}>{usuario.email}</Text>
      </View>

      <AvisoDeEmail />

      <View style={[styles.cartao, styles.numeros]}>
        {contagem ? (
          <>
            <Numero valor={contagem.criadas} rotulo="Criadas por você" />
            <View style={styles.divisor} aria-hidden />
            <Numero valor={contagem.salvas} rotulo="Salvas do catálogo" />
          </>
        ) : falhou ? (
          <Text style={styles.email}>Não deu para contar suas receitas agora.</Text>
        ) : (
          <ActivityIndicator color={colors.morangoDoce} accessibilityLabel="Carregando" />
        )}
      </View>

      <CopiaNaNuvem />

      <View style={styles.botoes}>
        <Botao rotulo="Editar perfil" onPress={() => router.push('/perfil/editar')} />
        <Botao
          rotulo="Alterar senha"
          variante="secundario"
          onPress={() => router.push('/perfil/senha')}
        />
      </View>

      <View style={styles.cartao}>
        <Linha
          Icone={Trash2}
          rotulo="Lixeira"
          detalhe="Receitas excluídas ficam 30 dias"
          contador={contagem?.naLixeira}
          onPress={irParaLixeira}
        />
        <Linha Icone={LogOut} rotulo="Sair da conta" onPress={() => setConfirmandoSaida(true)} />
        <Linha
          Icone={UserX}
          rotulo="Excluir conta"
          detalhe={naNuvem ? 'Apaga também a cópia na nuvem' : undefined}
          destrutiva
          onPress={() => setExcluindo(true)}
        />
      </View>

      <TextosLegais />

      <ConfirmModal
        visivel={confirmandoSaida}
        Icone={LogOut}
        tomDaAcaoPrincipal="positivo"
        titulo="Sair da conta?"
        mensagem="Suas receitas continuam guardadas neste aparelho. É só entrar de novo para vê-las."
        rotuloConfirmar="Sair"
        rotuloCancelar="Ficar"
        onConfirmar={confirmarSaida}
        onCancelar={() => setConfirmandoSaida(false)}
      />
      <DeleteAccountModal
        visivel={excluindo}
        onCancelar={() => setExcluindo(false)}
        onExcluir={excluirConta}
      />
    </Pagina>
  );
}

const styles = StyleSheet.create({
  centro: {
    alignItems: 'center',
    gap: spacing.xs,
  },
  nome: {
    ...typography.title,
    marginTop: spacing.sm,
    textAlign: 'center',
    color: colors.chocolate,
  },
  email: {
    ...typography.body,
    textAlign: 'center',
    color: colors.textoSuave,
  },
  // Protótipo F2: 22 px entre o texto e o botão, 7 px entre avatar, título e descrição.
  convite: {
    gap: 22,
    paddingTop: 22,
  },
  centroDoConvite: {
    gap: 7,
  },
  nomeDoConvite: {
    marginTop: 0,
  },
  cartao: {
    gap: spacing.xs,
    padding: spacing.lg,
    backgroundColor: colors.papel,
    borderWidth: 1,
    borderColor: colors.borda,
    borderRadius: radius.card,
  },
  numeros: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  numero: {
    flex: 1,
    alignItems: 'center',
  },
  numeroValor: {
    ...typography.title,
    color: colors.morangoDoce,
  },
  numeroRotulo: {
    ...typography.meta,
    textAlign: 'center',
    color: colors.textoMedio,
  },
  divisor: {
    width: 1,
    height: 40,
    backgroundColor: colors.borda,
  },
  botoes: {
    gap: spacing.md,
  },
  linha: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderRadius: radius.tile,
  },
  linhaPressionada: {
    backgroundColor: colors.creme,
  },
  linhaIcone: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
    backgroundColor: colors.morangoClaro,
  },
  linhaTextos: {
    flex: 1,
  },
  linhaRotulo: {
    ...typography.cardTitle,
    color: colors.chocolate,
  },
  destrutivo: {
    color: colors.morangoDoce,
  },
  linhaDetalhe: {
    ...typography.fieldHint,
    color: colors.textoSuave,
  },
  contador: {
    minWidth: 28,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
    borderRadius: radius.full,
    backgroundColor: colors.morangoClaro,
  },
  contadorTexto: {
    ...typography.counter,
    color: colors.morangoDoce,
  },
});
