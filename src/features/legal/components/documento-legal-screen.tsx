import { openURL } from 'expo-linking';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Pagina } from '@/components/pagina';
import { useToast } from '@/components/toast';
import { useAuth } from '@/features/auth/auth-provider';
import { registrarAviso } from '@/lib/log';
import { colors, layout, spacing, typography } from '@/theme';

import {
  DATA_DE_ATUALIZACAO,
  DOCUMENTOS,
  EMAIL_DE_CONTATO,
  VERSAO,
  dataPorExtenso,
  type NomeDoDocumento,
} from '..';

export function DocumentoLegalScreen({ documento }: { documento: NomeDoDocumento }) {
  const { titulo, secoes, url } = DOCUMENTOS[documento];
  const { sessao } = useAuth();
  const mostrarAviso = useToast();

  // Aberta por um link direto, não há para onde voltar, e a tela inicial depende da sessão.
  const voltar = () => {
    if (router.canGoBack()) router.back();
    else router.replace(sessao ? '/' : '/login');
  };

  const escrever = () =>
    openURL(`mailto:${EMAIL_DE_CONTATO}`).catch((erro) => {
      registrarAviso('Não foi possível abrir o e-mail.', erro);
      mostrarAviso(`Escreva para ${EMAIL_DE_CONTATO}.`);
    });

  return (
    <Pagina titulo={titulo} onVoltar={voltar}>
      <View>
        <Text style={styles.nota}>
          Versão {VERSAO}, de {dataPorExtenso(DATA_DE_ATUALIZACAO)}
        </Text>
        <Pressable
          accessibilityRole="link"
          accessibilityLabel={`Contato: ${EMAIL_DE_CONTATO}`}
          accessibilityHint="Abre o aplicativo de e-mail"
          onPress={escrever}
          style={styles.contato}>
          <Text style={styles.nota}>
            Contato: <Text style={styles.link}>{EMAIL_DE_CONTATO}</Text>
          </Text>
        </Pressable>
        <Text style={styles.nota} selectable>
          Versão pública em {url}
        </Text>
      </View>

      {secoes.map((secao) => (
        <View key={secao.titulo} style={styles.secao}>
          <Text role="heading" style={styles.titulo}>
            {secao.titulo}
          </Text>
          {secao.paragrafos.map((paragrafo) => (
            <Text key={paragrafo} style={styles.texto} selectable>
              {paragrafo}
            </Text>
          ))}
          {secao.itens?.map((item) => (
            <View key={item} style={styles.item}>
              <Text style={styles.texto} aria-hidden>
                •
              </Text>
              <Text style={[styles.texto, styles.textoDoItem]} selectable>
                {item}
              </Text>
            </View>
          ))}
        </View>
      ))}
    </Pagina>
  );
}

const styles = StyleSheet.create({
  nota: {
    ...typography.fieldHint,
    color: colors.textoSuave,
  },
  contato: {
    minHeight: layout.touchTarget,
    justifyContent: 'center',
  },
  link: {
    color: colors.morangoDoce,
    textDecorationLine: 'underline',
  },
  secao: {
    gap: spacing.sm,
  },
  titulo: {
    ...typography.cardTitle,
    color: colors.chocolate,
  },
  texto: {
    ...typography.body,
    color: colors.textoMedio,
  },
  item: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  textoDoItem: {
    flex: 1,
  },
});
