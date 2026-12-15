import { ArrowDown, ArrowUp, Equal } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { GestureDetector, type PanGesture } from 'react-native-gesture-handler';

import { colors, layout, radius, spacing, typography } from '@/theme';

import { campoDoPasso, type PassoForm } from '../../form-state';
import { LIMITE_INSTRUCAO_PASSO, LIMITE_TITULO_PASSO, maximoDoCampo } from '../../limites';
import { RowErrors, TextField } from './field';
import { ItemNumber, RemoveButton } from './list-parts';

type StepCardProps = {
  passo: PassoForm;
  numero: number;
  total: number;
  arrasto: PanGesture;
  onMudar: (mudanca: Partial<PassoForm>) => void;
  onRemover: () => void;
  /** -1 sobe uma posição, 1 desce. */
  onMover: (direcao: -1 | 1) => void;
};

export function StepCard({
  passo,
  numero,
  total,
  arrasto,
  onMudar,
  onRemover,
  onMover,
}: StepCardProps) {
  const [mostrarMover, setMostrarMover] = useState(false);
  const campo = (nome: keyof PassoForm) => campoDoPasso(passo.chave, nome);
  const doPasso = `do passo ${numero}`;
  const unico = total === 1;
  const primeiro = numero === 1;
  const ultimo = numero === total;

  return (
    <View style={styles.card}>
      <View style={styles.heading}>
        <ItemNumber numero={numero} destaque />
        <Text role="heading" aria-label={`Passo ${numero}`} style={styles.title}>
          {primeiro ? 'Arraste para reordenar' : `Passo ${numero}`}
        </Text>
        <RemoveButton
          rotulo={`Remover passo ${numero}`}
          motivo={unico ? 'Mínimo de 1 passo' : undefined}
          onPress={onRemover}
        />
        <GestureDetector gesture={arrasto}>
          <View collapsable={false}>
            <Pressable
              role="button"
              accessibilityLabel={`Reordenar passo ${numero}`}
              accessibilityHint="Arraste, ou toque para ver as opções de mover para cima e para baixo"
              aria-expanded={mostrarMover}
              accessibilityActions={[
                { name: 'cima', label: 'Mover para cima' },
                { name: 'baixo', label: 'Mover para baixo' },
              ]}
              onAccessibilityAction={({ nativeEvent }) =>
                onMover(nativeEvent.actionName === 'cima' ? -1 : 1)
              }
              onPress={() => setMostrarMover((aberto) => !aberto)}
              style={({ pressed }) => [styles.handle, pressed && styles.pressed]}>
              <Equal size={24} strokeWidth={3.5} color={colors.textoSuave} />
            </Pressable>
          </View>
        </GestureDetector>
      </View>

      {mostrarMover && (
        <View style={styles.moveRow}>
          <MoveButton
            rotulo="Mover para cima"
            Icone={ArrowUp}
            disabled={primeiro}
            onPress={() => onMover(-1)}
          />
          <MoveButton
            rotulo="Mover para baixo"
            Icone={ArrowDown}
            disabled={ultimo}
            onPress={() => onMover(1)}
          />
        </View>
      )}

      <TextField
        campo={campo('titulo')}
        rotulo="Título curto"
        descricao={`Título curto ${doPasso}`}
        placeholder="Ex.: Sove a massa"
        maxLength={maximoDoCampo(LIMITE_TITULO_PASSO, passo.titulo)}
        value={passo.titulo}
        onChangeText={(titulo) => onMudar({ titulo })}
      />
      <TextField
        campo={campo('instrucao')}
        rotulo="Instrução"
        descricao={`Instrução ${doPasso}`}
        placeholder="Descreva o que fazer neste passo"
        multiline
        maxLength={maximoDoCampo(LIMITE_INSTRUCAO_PASSO, passo.instrucao)}
        value={passo.instrucao}
        onChangeText={(instrucao) => onMudar({ instrucao })}
      />
      <View style={styles.row}>
        <TextField
          campo={campo('minutos')}
          rotulo="Minutos"
          semMensagem
          opcional
          descricao={`Minutos ${doPasso}`}
          placeholder="Sem timer"
          keyboardType="number-pad"
          inputMode="numeric"
          style={styles.half}
          value={passo.minutos}
          onChangeText={(minutos) => onMudar({ minutos })}
        />
        <TextField
          campo={campo('segundos')}
          rotulo="Segundos"
          opcional
          descricao={`Segundos ${doPasso}`}
          placeholder="0"
          keyboardType="number-pad"
          inputMode="numeric"
          style={styles.half}
          value={passo.segundos}
          onChangeText={(segundos) => onMudar({ segundos })}
        />
      </View>
      <RowErrors campos={[campo('minutos')]} />
    </View>
  );
}

type MoveButtonProps = {
  rotulo: string;
  Icone: typeof ArrowUp;
  disabled: boolean;
  onPress: () => void;
};

function MoveButton({ rotulo, Icone, disabled, onPress }: MoveButtonProps) {
  return (
    <Pressable
      role="button"
      accessibilityState={{ disabled }}
      aria-disabled={disabled}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.move,
        disabled && styles.moveDisabled,
        pressed && styles.pressed,
      ]}>
      <View aria-hidden>
        <Icone size={18} strokeWidth={3} color={colors.chocolate} />
      </View>
      <Text style={styles.moveText}>{rotulo}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.md,
    padding: spacing.lg,
    backgroundColor: colors.papel,
    borderWidth: 1,
    borderColor: colors.borda,
    borderRadius: radius.card,
  },
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  title: {
    ...typography.itemTitle,
    flex: 1,
    color: colors.textoSuave,
  },
  handle: {
    width: layout.touchTarget,
    height: layout.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },
  moveRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  move: {
    flexGrow: 1,
    minHeight: layout.touchTarget,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.miolo,
    borderRadius: radius.full,
  },
  moveDisabled: {
    opacity: 0.4,
  },
  pressed: {
    opacity: 0.7,
  },
  moveText: {
    ...typography.fieldLabel,
    color: colors.chocolate,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  half: {
    flex: 1,
  },
});
