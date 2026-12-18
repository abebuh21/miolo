import { StyleSheet, View } from 'react-native';

import { layout, spacing } from '@/theme';

import { usePreparoMinimizado } from '../use-active-prep';
import { MiniCard } from './mini-card';

/** As abas em que o card aparece: Estante, Guia de trocas e Calculadora. Perfil fica sem. */
const ABAS_COM_CARD: readonly string[] = ['index', 'trocas', 'calculadora'];

type MiniCardDasAbasProps = {
  /** Nome da rota da aba em foco. */
  rota: string;
};

/** O mini card acima da barra de abas: só com o preparo minimizado, e só na Estante, nas Trocas e na Calculadora. */
export function MiniCardDasAbas({ rota }: MiniCardDasAbasProps) {
  const minimizado = usePreparoMinimizado();

  if (!minimizado || !ABAS_COM_CARD.includes(rota)) return null;

  return (
    <View style={styles.area}>
      <MiniCard />
    </View>
  );
}

const styles = StyleSheet.create({
  // A barra já deixa 10 px de cada lado; o card fica a 20 px da borda, como no protótipo (350 de 390).
  area: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: layout.maxBarWidth - spacing.xl,
    paddingHorizontal: spacing.sm + 2,
    // Entre o card e o "+" da barra.
    paddingBottom: spacing.lg + 2,
  },
});
