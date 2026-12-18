import { router } from 'expo-router';
import { ChefHat, ListChecks } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ConfirmModal } from '@/components/confirm-modal';
import { useChecklist } from '@/features/bench/use-checklist';
import type { Ingrediente } from '@/features/recipes/types';
import { colors, radius, spacing, typography } from '@/theme';

import { encerrarPreparo, obterPreparo } from '../active-prep';
import { situacaoDoPreparo } from '../active-state';
import { resumirFaltantes } from '../missing-items';
import { voltarAoPreparo } from '../voltar-ao-preparo';
import { OutroPreparoModal } from './outro-preparo-modal';

type CookButtonProps = {
  receitaId: number;
  /** O nome da receita, para dizer o que ficaria no lugar do preparo em andamento. */
  titulo: string;
  ingredientes: Ingrediente[];
  quantidade: number;
  /** Sem passos não há o que preparar. */
  desabilitado?: boolean;
};

/** RF11: abre o modo Mão na massa com a escala escolhida na Bancada. */
export function CookButton({
  receitaId,
  titulo,
  ingredientes,
  quantidade,
  desabilitado = false,
}: CookButtonProps) {
  const { marcados } = useChecklist(receitaId, ingredientes);
  const [aviso, setAviso] = useState<ReturnType<typeof resumirFaltantes>>(null);
  const [perguntando, setPerguntando] = useState(false);

  const abrirPreparo = (escala: string) =>
    router.push({
      pathname: '/receita/[id]/preparo',
      params: { id: String(receitaId), quantidade: escala },
    });

  const comecar = () => {
    setAviso(null);
    abrirPreparo(String(quantidade));
  };

  /** Antes de abrir o preparo, avisa dos itens por separar, se houver. */
  const comecarOuAvisar = () => {
    const faltantes = resumirFaltantes(ingredientes, marcados);
    if (faltantes) setAviso(faltantes);
    else comecar();
  };

  const encerrarEComecar = () => {
    setPerguntando(false);
    encerrarPreparo();
    comecarOuAvisar();
  };

  const voltarAoPreparoAtivo = () => {
    setPerguntando(false);
    const ativo = obterPreparo();
    if (ativo) voltarAoPreparo(ativo);
  };

  const aoTocar = () => {
    const ativo = obterPreparo();
    const situacao = situacaoDoPreparo(ativo, receitaId);

    // Preparo desta receita em andamento: retoma de onde parou, com a escala que ele já tem.
    if (ativo && situacao === 'mesma') return abrirPreparo(ativo.quantidade);

    if (situacao === 'outra') return setPerguntando(true);

    comecarOuAvisar();
  };

  return (
    <View style={styles.container}>
      <Pressable
        role="button"
        accessibilityState={{ disabled: desabilitado }}
        disabled={desabilitado}
        onPress={aoTocar}
        style={({ pressed }) => [styles.botao, (pressed || desabilitado) && styles.apagado]}>
        <ChefHat size={24} strokeWidth={2.75} color={colors.papel} aria-hidden />
        <Text style={styles.texto}>Mão na massa</Text>
      </Pressable>
      {desabilitado && (
        <Text style={styles.aviso}>Esta receita ainda não tem passos para preparar.</Text>
      )}
      <OutroPreparoModal
        visivel={perguntando}
        receitaId={receitaId}
        tituloDaReceita={titulo}
        onVoltarAoPreparo={voltarAoPreparoAtivo}
        onEncerrarEComecar={encerrarEComecar}
        onFechar={() => setPerguntando(false)}
      />
      <ConfirmModal
        visivel={aviso !== null}
        Icone={ListChecks}
        titulo={aviso?.titulo ?? ''}
        mensagem={aviso?.mensagem ?? ''}
        rotuloConfirmar="Separar os itens"
        rotuloCancelar="Começar assim mesmo"
        tomDaAcaoPrincipal="positivo"
        fecharAoTocarFora={false}
        onConfirmar={() => setAviso(null)}
        onCancelar={comecar}
        onVoltar={() => setAviso(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.sm,
  },
  botao: {
    minHeight: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.morangoDoce,
    borderRadius: radius.full,
  },
  apagado: {
    opacity: 0.6,
  },
  texto: {
    ...typography.button,
    color: colors.papel,
  },
  aviso: {
    ...typography.fieldHint,
    textAlign: 'center',
    color: colors.textoSuave,
  },
});
