import { List } from 'lucide-react-native';
import { useRef, useState, type ComponentRef } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { focarNoAcessivel } from '@/components/accessibility-focus';
import { IngredientSheet } from '@/features/converter/ingredient-sheet';
import {
  CATEGORIAS_DAS_TROCAS,
  INGREDIENTES_DAS_TROCAS,
  unidadeUsualDaTroca,
} from '@/features/swaps/ingredient-options';
import { colors, layout, radius, spacing, typography } from '@/theme';

import { campoDoIngrediente, type IngredienteForm } from '../../form-state';
import { LIMITE_NOME_INGREDIENTE, LIMITE_SUBSTITUTO, maximoDoCampo } from '../../limites';
import { RowErrors, TextField } from './field';
import { ItemNumber, RemoveButton } from './list-parts';
import { UnitSelect } from './unit-select';

type IngredientCardProps = {
  ingrediente: IngredienteForm;
  numero: number;
  unico: boolean;
  onMudar: (mudanca: Partial<IngredienteForm>) => void;
  onRemover: () => void;
};

export function IngredientCard({
  ingrediente,
  numero,
  unico,
  onMudar,
  onRemover,
}: IngredientCardProps) {
  const campo = (nome: keyof IngredienteForm) => campoDoIngrediente(ingrediente.chave, nome);
  const doIngrediente = `do ingrediente ${numero}`;
  const [escolhendo, setEscolhendo] = useState(false);
  const botao = useRef<ComponentRef<typeof Pressable>>(null);

  const fecharEscolha = () => {
    setEscolhendo(false);
    // O foco volta ao botão que abriu a folha.
    setTimeout(() => focarNoAcessivel(botao.current), 300);
  };

  return (
    <View style={styles.card}>
      <View style={styles.heading}>
        <ItemNumber numero={numero} />
        <Text role="heading" style={styles.title}>
          Ingrediente {numero}
        </Text>
        <RemoveButton
          rotulo={`Remover ingrediente ${numero}`}
          motivo={unico ? 'Mínimo de 1 ingrediente' : undefined}
          onPress={onRemover}
        />
      </View>

      <TextField
        campo={campo('nome')}
        rotulo="Nome (obrigatório)"
        descricao={`Nome ${doIngrediente}, obrigatório`}
        placeholder="Ex: Farinha de trigo"
        maxLength={maximoDoCampo(LIMITE_NOME_INGREDIENTE, ingrediente.nome)}
        value={ingrediente.nome}
        onChangeText={(nome) => onMudar({ nome })}
        acao={
          <Pressable
            ref={botao}
            role="button"
            accessibilityLabel={`Escolher da lista o nome ${doIngrediente}`}
            onPress={() => setEscolhendo(true)}
            style={({ pressed }) => [styles.escolher, pressed && styles.escolherPressionado]}>
            <List size={20} strokeWidth={2.5} color={colors.chocolate} />
          </Pressable>
        }
      />
      <IngredientSheet
        visivel={escolhendo}
        ingredientes={INGREDIENTES_DAS_TROCAS}
        categorias={CATEGORIAS_DAS_TROCAS}
        selecionado={ingrediente.nome}
        aviso="Não achou? Arraste para baixo e digite o nome no campo."
        onEscolher={(nome) => {
          onMudar({ nome, unidade: unidadeUsualDaTroca(nome) });
          fecharEscolha();
        }}
        onFechar={fecharEscolha}
      />

      <View style={styles.row}>
        <TextField
          campo={campo('quantidade')}
          rotulo="Quantidade"
          semMensagem
          descricao={`Quantidade ${doIngrediente}. Deixe em branco para a gosto`}
          placeholder="a gosto"
          keyboardType="decimal-pad"
          inputMode="decimal"
          style={styles.quantity}
          value={ingrediente.quantidade}
          onChangeText={(quantidade) => onMudar({ quantidade })}
        />
        <View style={styles.unit}>
          <UnitSelect
            campo={campo('unidade')}
            descricao={`Unidade ${doIngrediente}`}
            valor={ingrediente.unidade}
            onEscolher={(unidade) => onMudar({ unidade })}
          />
        </View>
      </View>
      <RowErrors campos={[campo('quantidade')]} />

      <Pressable
        role="switch"
        accessibilityLabel={`Ingrediente ${numero} escala com o rendimento`}
        accessibilityState={{ checked: ingrediente.escala }}
        aria-checked={ingrediente.escala}
        onPress={() => onMudar({ escala: !ingrediente.escala })}
        style={styles.switchRow}>
        <Text style={styles.switchText}>Escala com o rendimento</Text>
        <View style={[styles.track, ingrediente.escala && styles.trackOn]}>
          <View style={[styles.thumb, ingrediente.escala && styles.thumbOn]} />
        </View>
      </Pressable>

      <TextField
        campo={campo('substituto')}
        rotulo="Substituto testado"
        opcional
        descricao={`Substituto testado ${doIngrediente}`}
        placeholder="Ex: 1 col. de linhaça + 3 de água"
        maxLength={maximoDoCampo(LIMITE_SUBSTITUTO, ingrediente.substituto)}
        value={ingrediente.substituto}
        onChangeText={(substituto) => onMudar({ substituto })}
      />
    </View>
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
    gap: spacing.md,
  },
  title: {
    ...typography.itemTitle,
    flex: 1,
    color: colors.textoSuave,
  },
  // 36 px, com o fundo `miolo` a 55%, como no protótipo (D5).
  escolher: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: `${colors.miolo}8C`,
    borderRadius: radius.full,
  },
  escolherPressionado: {
    opacity: 0.7,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  quantity: {
    flex: 1,
  },
  unit: {
    flex: 2,
  },
  switchRow: {
    minHeight: layout.touchTarget,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  switchText: {
    ...typography.switchLabel,
    flexShrink: 1,
    color: colors.chocolate,
  },
  track: {
    width: 56,
    height: 32,
    justifyContent: 'center',
    padding: spacing.xs,
    backgroundColor: colors.textoSuave,
    borderRadius: radius.full,
  },
  trackOn: {
    backgroundColor: colors.manjericao,
  },
  thumb: {
    width: 24,
    height: 24,
    backgroundColor: colors.papel,
    borderRadius: radius.full,
  },
  thumbOn: {
    alignSelf: 'flex-end',
  },
});
