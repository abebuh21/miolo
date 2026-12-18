import { useMemo, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CategoryFilter } from '@/components/category-filter';
import { ScreenHeading } from '@/components/screen';
import { useTabBarHeight } from '@/components/use-tab-bar-height';
import { SearchField } from '@/features/recipes/components/search-field';
import { TROCAS } from '@/features/swaps/data';
import { categoriasDasTrocas, filtrarTrocas, type FiltroDeTrocas } from '@/features/swaps/filter';
import { NoSwaps } from '@/features/swaps/no-swaps';
import { SwapCard } from '@/features/swaps/swap-card';
import { colors, layout, spacing } from '@/theme';

const OPCOES = categoriasDasTrocas(TROCAS).map((categoria) => ({ valor: categoria, rotulo: categoria }));
const SEM_FILTRO: FiltroDeTrocas = { busca: '', categoria: undefined };

export default function TrocasScreen() {
  const insets = useSafeAreaInsets();
  const alturaDaBarra = useTabBarHeight();
  // A aba continua montada ao sair dela, então busca e filtro se mantêm.
  const [filtro, setFiltro] = useState(SEM_FILTRO);
  const resultado = useMemo(() => filtrarTrocas(TROCAS, filtro), [filtro]);

  const mudar = (mudanca: Partial<FiltroDeTrocas>) =>
    setFiltro((atual) => ({ ...atual, ...mudanca }));

  return (
    <FlatList
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: insets.top + spacing.xxl,
          paddingLeft: insets.left + spacing.xl,
          paddingRight: insets.right + spacing.xl,
          // A barra de abas flutua sobre o fim da tela.
          paddingBottom: alturaDaBarra + spacing.lg,
        },
      ]}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="none"
      automaticallyAdjustKeyboardInsets
      data={resultado}
      keyExtractor={(item) => item.slug}
      renderItem={({ item }) => <SwapCard item={item} />}
      ItemSeparatorComponent={Separator}
      ListHeaderComponent={
        <View style={styles.header}>
          <ScreenHeading
            overline="Guia de trocas rápidas"
            title="Faltou ingrediente? Dá para trocar!"
          />
          <SearchField
            value={filtro.busca}
            placeholder="Buscar por ingredientes"
            onChangeText={(busca) => mudar({ busca })}
          />
          <CategoryFilter
            opcoes={OPCOES}
            selecionada={filtro.categoria}
            onSelecionar={(categoria) => mudar({ categoria })}
          />
        </View>
      }
      ListEmptyComponent={<NoSwaps onLimpar={() => setFiltro(SEM_FILTRO)} />}
    />
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.creme,
  },
  content: {
    width: '100%',
    maxWidth: layout.maxContentWidth + spacing.xl * 2,
    alignSelf: 'center',
  },
  header: {
    gap: spacing.md,
    paddingBottom: spacing.md,
  },
  separator: {
    height: spacing.md,
  },
});
