import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { focarNoAcessivel } from '@/components/accessibility-focus';
import type { UnidadeDeMedida } from '@/features/measures/units';

import { ApproxNote } from './approx-note';
import { IngredientCard } from './ingredient-card';
import { IngredientSheet } from './ingredient-sheet';
import { INGREDIENTES_DO_CONVERSOR, type OpcaoDeIngrediente } from './ingredient-list';
import { ESPACO_ENTRE_CARDS } from './layout';
import { QuantityCard } from './quantity-card';
import { ResultCard } from './result-card';
import { useConversor } from './use-converter';

type ConversorProps = {
  /** O ingrediente em que o conversor começa. */
  ingredienteInicial?: string;
  valorInicial?: string;
  unidadeInicial?: UnidadeDeMedida;
  /** Os ingredientes que a escolha oferece. Sem isto, a lista geral da tabela de densidades. */
  ingredientes?: readonly OpcaoDeIngrediente[];
};

/** O conversor inteiro: ingrediente, valor com unidades, as quatro caixas e a nota. */
export function Conversor({
  ingredientes = INGREDIENTES_DO_CONVERSOR,
  ...inicial
}: ConversorProps) {
  const conversor = useConversor(inicial);
  const [escolhendo, setEscolhendo] = useState(false);
  const cartao = useRef<ComponentRef<typeof Pressable>>(null);
  const estavaEscolhendo = useRef(false);

  // Ao fechar a folha, o foco do leitor de tela volta ao cartão que a abriu.
  useEffect(() => {
    if (estavaEscolhendo.current && !escolhendo) focarNoAcessivel(cartao.current);
    estavaEscolhendo.current = escolhendo;
  }, [escolhendo]);

  return (
    <View style={styles.coluna}>
      <IngredientCard
        ref={cartao}
        nome={conversor.ingrediente}
        onPress={() => setEscolhendo(true)}
      />
      <QuantityCard
        texto={conversor.texto}
        onChangeText={conversor.setTexto}
        unidade={conversor.unidade}
        onSelecionarUnidade={conversor.setUnidade}
        erro={conversor.vista.erro}
      />
      <ResultCard vista={conversor.vista} />
      <ApproxNote />
      <IngredientSheet
        visivel={escolhendo}
        ingredientes={ingredientes}
        selecionado={conversor.ingrediente}
        onEscolher={(nome) => {
          conversor.escolherIngrediente(nome);
          setEscolhendo(false);
        }}
        onFechar={() => setEscolhendo(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  coluna: {
    gap: ESPACO_ENTRE_CARDS,
  },
});
