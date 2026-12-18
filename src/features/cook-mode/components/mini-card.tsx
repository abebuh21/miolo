import { router } from 'expo-router';
import { Bell, Check } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { colors, fontFamily, layout, radius, spacing } from '@/theme';

import {
  avancarPreparo,
  concluirPreparo,
  silenciarAlarme,
  type VisaoDoPreparo,
} from '../active-prep';
import { passoAtual, progressoDoPreparo } from '../active-state';
import { falarRestante, formatarDuracaoExtenso, formatarRelogio, type EstadoDoTimer } from '../timer';
import { toqueLeve } from '../haptics';
import { empilharPronta } from '../navigation';
import { usePreparoAtivo, useRelogioDoPasso } from '../use-active-prep';

const CIRCULO = 44;
const AUMENTO_MAXIMO_DA_FONTE = 1.3;
// Largura do relógio de 5 e de 7 caracteres ("09:42", "1:00:00"), na fonte de 20 px.
const LARGURA_DO_RELOGIO = 56;
const LARGURA_DO_RELOGIO_LONGO = 76;

/** Fonte aumentada alarga o relógio; a largura fixa impede que ele pule a cada segundo. */
function larguraDoRelogio(relogio: string, fontScale: number) {
  const base = relogio.length > 5 ? LARGURA_DO_RELOGIO_LONGO : LARGURA_DO_RELOGIO;
  return Math.ceil(base * Math.min(Math.max(fontScale, 1), AUMENTO_MAXIMO_DA_FONTE));
}

function falarTimer(timer: EstadoDoTimer | null): string {
  if (!timer) return 'sem timer neste passo';
  if (timer.status === 'parado') {
    return `timer parado em ${formatarDuracaoExtenso(timer.duracaoMs / 1000)}`;
  }
  if (timer.status === 'pausado') return `timer pausado, ${falarRestante(timer.restanteMs)}`;
  return falarRestante(timer.restanteMs);
}

function nomeAcessivel(visao: VisaoDoPreparo, titulo: string, timer: EstadoDoTimer | null) {
  const { atual, total } = progressoDoPreparo(visao);
  if (timer?.status === 'terminado') {
    return `Tempo! ${titulo}. Preparo em andamento: ${visao.titulo}. Toque para voltar ao preparo`;
  }
  return `Preparo em andamento. ${visao.titulo}, passo ${atual} de ${total}, ${falarTimer(timer)}. Toque para voltar ao preparo`;
}

function voltarAoPreparo(visao: VisaoDoPreparo) {
  // Se o alarme está tocando, tocar no card já é a resposta a ele.
  silenciarAlarme();
  router.push({
    pathname: '/receita/[id]/preparo',
    params: { id: String(visao.receitaId), quantidade: visao.quantidade },
  });
}

/** O atalho verde: conclui o passo sem abrir o preparo. No último, conclui a receita. */
function concluirPassoDoCard() {
  void toqueLeve();
  silenciarAlarme();
  if (!avancarPreparo()) return;
  const concluido = concluirPreparo();
  if (concluido) empilharPronta(concluido.receitaId, concluido.quantidade, concluido.duracaoSeg);
}

/**
 * Mostra onde a pessoa parou quando o preparo está minimizado. Quem decide em quais telas ele
 * aparece é o layout das abas. Sem preparo ou com a tela do preparo aberta, não desenha nada.
 */
export function MiniCard() {
  const visao = usePreparoAtivo();
  const timer = useRelogioDoPasso();
  const { fontScale } = useWindowDimensions();

  if (!visao?.minimizado) return null;

  const passo = passoAtual(visao);
  const titulo = passo?.titulo ?? '';
  const { atual, total } = progressoDoPreparo(visao);
  const terminou = timer?.status === 'terminado';
  const ultimo = atual === total;
  const voltar = () => voltarAoPreparo(visao);

  return (
    <View style={[styles.card, terminou && styles.aviso]}>
      <View style={styles.linha}>
        <Pressable
          role="button"
          accessibilityLabel={nomeAcessivel(visao, titulo, timer)}
          onPress={voltar}
          style={({ pressed }) => [styles.toque, pressed && styles.pressionado]}>
          <View style={[styles.etapa, terminou ? styles.etapaDoAviso : styles.etapaNormal]}>
            {terminou ? (
              <Bell size={24} strokeWidth={2.5} color={colors.papel} />
            ) : (
              <Text maxFontSizeMultiplier={AUMENTO_MAXIMO_DA_FONTE} style={styles.etapaTexto}>
                {atual}/{total}
              </Text>
            )}
          </View>

          <View style={styles.textos}>
            <Text
              numberOfLines={1}
              maxFontSizeMultiplier={AUMENTO_MAXIMO_DA_FONTE}
              style={[styles.titulo, terminou && styles.tituloDoAviso]}>
              {terminou ? `Tempo! ${titulo}` : visao.titulo}
            </Text>
            <Text
              numberOfLines={1}
              maxFontSizeMultiplier={AUMENTO_MAXIMO_DA_FONTE}
              style={[styles.subtitulo, terminou && styles.subtituloDoAviso]}>
              {terminou ? 'Toque para voltar ao preparo' : `Passo ${atual} · ${titulo}`}
            </Text>
          </View>

          {!terminou && <Relogio timer={timer} fontScale={fontScale} />}
        </Pressable>

        <Pressable
          role="button"
          accessibilityLabel={ultimo ? 'Concluir receita' : `Concluir passo ${atual}: ${titulo}`}
          onPress={concluirPassoDoCard}
          style={({ pressed }) => [
            styles.botao,
            terminou ? styles.botaoDoAviso : styles.botaoNormal,
            pressed && styles.pressionado,
          ]}>
          <Check size={22} strokeWidth={3} color={terminou ? colors.morangoDoce : colors.cacau} aria-hidden />
        </Pressable>
      </View>

      <Pressable accessible={false} onPress={voltar}>
        <Segmentos total={total} atual={atual} aviso={terminou} />
      </Pressable>
    </View>
  );
}

function Relogio({ timer, fontScale }: { timer: EstadoDoTimer | null; fontScale: number }) {
  if (!timer) {
    return (
      <Text maxFontSizeMultiplier={AUMENTO_MAXIMO_DA_FONTE} style={styles.semTimer}>
        Sem timer
      </Text>
    );
  }

  const relogio = formatarRelogio(timer.restanteMs);
  const pausado = timer.status === 'pausado';

  return (
    <View style={[styles.relogio, { width: larguraDoRelogio(relogio, fontScale) }]}>
      <Text
        numberOfLines={1}
        maxFontSizeMultiplier={AUMENTO_MAXIMO_DA_FONTE}
        style={[styles.relogioTexto, pausado && styles.relogioPausado]}>
        {relogio}
      </Text>
      {pausado && (
        <Text maxFontSizeMultiplier={AUMENTO_MAXIMO_DA_FONTE} style={styles.pausado}>
          pausado
        </Text>
      )}
    </View>
  );
}

/** Um segmento por passo: os concluídos e o atual preenchidos. */
function Segmentos({ total, atual, aviso }: { total: number; atual: number; aviso: boolean }) {
  return (
    <View style={styles.segmentos}>
      {Array.from({ length: total }, (_, i) => {
        const posicao = i + 1;
        const estilo =
          posicao < atual
            ? styles.concluido
            : posicao === atual
              ? aviso
                ? styles.atualNoAviso
                : styles.atual
              : aviso
                ? styles.restanteNoAviso
                : styles.restante;
        return <View key={i} style={[styles.segmento, estilo]} />;
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignSelf: 'stretch',
    gap: spacing.md + spacing.xs,
    padding: spacing.lg,
    backgroundColor: colors.cacau,
    borderRadius: 26,
    boxShadow: `0px 6px 16px ${colors.cacau}61`,
  },
  aviso: {
    backgroundColor: colors.morango,
  },
  pressionado: {
    opacity: 0.85,
  },
  linha: {
    minHeight: CIRCULO,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  toque: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  etapa: {
    width: CIRCULO,
    height: CIRCULO,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
  },
  etapaNormal: {
    borderWidth: 3,
    borderColor: colors.morango,
  },
  etapaDoAviso: {
    backgroundColor: `${colors.papel}38`,
  },
  etapaTexto: {
    fontFamily: fontFamily.bodyExtraBold,
    fontSize: 14,
    lineHeight: 20,
    color: colors.papel,
  },
  textos: {
    flex: 1,
    minWidth: 0,
  },
  titulo: {
    fontFamily: fontFamily.title,
    fontSize: 15,
    lineHeight: 20,
    color: colors.papel,
  },
  tituloDoAviso: {
    fontSize: 17,
    lineHeight: 22,
  },
  subtitulo: {
    fontFamily: fontFamily.bodyBold,
    fontSize: 13,
    lineHeight: 18,
    color: colors.borda,
  },
  subtituloDoAviso: {
    color: `${colors.papel}E6`,
  },
  relogio: {
    flexShrink: 0,
    alignItems: 'flex-end',
    marginRight: 4,
  },
  relogioTexto: {
    fontFamily: fontFamily.bodyExtraBold,
    fontSize: 20,
    lineHeight: 28,
    color: colors.papel,
  },
  relogioPausado: {
    opacity: 0.8,
  },
  pausado: {
    fontFamily: fontFamily.bodyBold,
    fontSize: 11,
    lineHeight: 14,
    color: colors.borda,
  },
  semTimer: {
    flexShrink: 0,
    fontFamily: fontFamily.bodySemiBold,
    fontSize: 13,
    lineHeight: 18,
    color: colors.borda,
  },
  botao: {
    width: layout.touchTarget,
    height: layout.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
  },
  botaoNormal: {
    backgroundColor: colors.salvia,
  },
  botaoDoAviso: {
    backgroundColor: colors.papel,
  },
  segmentos: {
    flexDirection: 'row',
    gap: 6,
  },
  segmento: {
    flex: 1,
    height: 4,
    borderRadius: radius.full,
  },
  concluido: { backgroundColor: colors.salvia },
  atual: { backgroundColor: colors.morango },
  restante: { backgroundColor: `${colors.papel}33` },
  atualNoAviso: { backgroundColor: colors.papel },
  restanteNoAviso: { backgroundColor: `${colors.papel}33` },
});
