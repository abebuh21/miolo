import { useFocusEffect } from 'expo-router';
import { MailWarning } from 'lucide-react-native';
import { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Botao } from '@/components/form/botao';
import { useToast } from '@/components/toast';
import { useAuth } from '@/features/auth/auth-provider';
import { MensagemDeErro } from '@/features/auth/components/mensagem-de-erro';
import { ErroDeConta } from '@/features/auth/errors';
import { registrarAviso } from '@/lib/log';
import { colors, radius, spacing, typography } from '@/theme';

/** Só aparece na conta da nuvem com o e-mail por confirmar. Não bloqueia nada. */
export function AvisoDeEmail() {
  const { servico } = useAuth();
  const mostrarAviso = useToast();
  const [pendente, setPendente] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      let cancelado = false;
      servico
        .emailVerificado?.()
        .then((verificado) => {
          if (!cancelado) setPendente(!verificado);
        })
        .catch((falha) => registrarAviso('Não foi possível conferir o e-mail.', falha));
      return () => {
        cancelado = true;
      };
    }, [servico]),
  );

  if (!pendente) return null;

  const reenviar = async () => {
    setEnviando(true);
    setErro(null);
    try {
      await servico.reenviarVerificacaoDeEmail?.();
      mostrarAviso('Link enviado. Olhe também o spam.');
    } catch (falha) {
      if (falha instanceof ErroDeConta) {
        setErro(falha.message);
      } else {
        registrarAviso('Não foi possível reenviar o link.', falha);
        setErro('Não deu para reenviar agora. Tente de novo em instantes.');
      }
    }
    setEnviando(false);
  };

  return (
    <View style={styles.cartao}>
      <View style={styles.linha}>
        <View aria-hidden>
          <MailWarning size={22} strokeWidth={2.5} color={colors.morangoDoce} />
        </View>
        <View style={styles.textos}>
          <Text style={styles.titulo}>Confirme seu e-mail</Text>
          <Text style={styles.texto}>Abra o link que enviamos para ele.</Text>
        </View>
      </View>
      <MensagemDeErro mensagem={erro} />
      <Botao rotulo="Reenviar link" variante="secundario" onPress={reenviar} carregando={enviando} />
    </View>
  );
}

const styles = StyleSheet.create({
  cartao: {
    gap: spacing.md,
    padding: spacing.lg,
    backgroundColor: colors.papel,
    borderWidth: 1,
    borderColor: colors.borda,
    borderRadius: radius.card,
  },
  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  textos: {
    flex: 1,
  },
  titulo: {
    ...typography.cardTitle,
    color: colors.chocolate,
  },
  texto: {
    ...typography.fieldHint,
    color: colors.textoSuave,
  },
});
