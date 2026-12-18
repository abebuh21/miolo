import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert, FlatList, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppHeader } from '@/components/app-header';
import { CategoryFilter } from '@/components/category-filter';
import { useToast } from '@/components/toast';
import { useTabBarHeight } from '@/components/use-tab-bar-height';
import { CatalogNotice } from '@/features/recipes/components/catalog-notice';
import { RecipeCard } from '@/features/recipes/components/recipe-card';
import { SearchField } from '@/features/recipes/components/search-field';
import {
  EmptyCatalog,
  EmptyNotebook,
  LoadingState,
  NoResults,
  ReadError,
} from '@/features/recipes/components/shelf-states';
import { ShelfTabs, type Aba } from '@/features/recipes/components/shelf-tabs';
import { rotuloCategoria } from '@/features/recipes/formatters';
import { agruparEmLinhas, colunasDoCatalogo } from '@/features/recipes/grid';
import { CATEGORIAS, type Categoria, type ResumoReceita } from '@/features/recipes/types';
import { useDebouncedValue } from '@/features/recipes/use-debounced-value';
import { useRecipes } from '@/features/recipes/use-recipes';
import { registrarAviso } from '@/lib/log';
import { colors, layout, spacing } from '@/theme';

const ATRASO_DA_BUSCA_MS = 250;
const OPCOES_DE_CATEGORIA = CATEGORIAS.map((categoria) => ({
  valor: categoria,
  rotulo: rotuloCategoria(categoria),
}));

const PLACEHOLDERS: Record<Aba, string> = {
  catalogo: 'Buscar receitas',
  minhas: 'Buscar nas minhas receitas',
};

type Filtro = { categoria?: Categoria; busca: string };

const SEM_FILTRO: Filtro = { categoria: undefined, busca: '' };

const abrirReceita = (id: number) =>
  router.push({ pathname: '/receita/[id]', params: { id: String(id) } });

const editarReceita = (id: number) =>
  router.push({ pathname: '/receita/[id]/editar', params: { id: String(id) } });

const criarReceita = () => router.push('/receita/nova');

function avisarFalha(erro: unknown) {
  registrarAviso('Não foi possível atualizar Minhas Receitas.', erro);
  Alert.alert('Não deu certo', 'Não foi possível atualizar Minhas Receitas. Tente de novo.');
}

export default function EstanteScreen() {
  const insets = useSafeAreaInsets();
  const alturaDaBarra = useTabBarHeight();
  const { width, fontScale } = useWindowDimensions();
  const [aba, setAba] = useState<Aba>('catalogo');
  const [filtros, setFiltros] = useState<Record<Aba, Filtro>>({
    catalogo: SEM_FILTRO,
    minhas: SEM_FILTRO,
  });
  const { aba: abaPedida } = useLocalSearchParams<{ aba?: string }>();

  // O formulário volta com `aba=minhas` depois de salvar. O filtro é limpo para a receita
  // não ficar escondida, e o parâmetro é consumido para não valer de novo.
  useFocusEffect(
    useCallback(() => {
      if (abaPedida !== 'minhas') return;
      setAba('minhas');
      setFiltros((atual) => ({ ...atual, minhas: SEM_FILTRO }));
      router.setParams({ aba: undefined });
    }, [abaPedida]),
  );
  // Um atraso por aba, para a busca de uma nunca ser aplicada na outra.
  const buscaNoCatalogo = useDebouncedValue(filtros.catalogo.busca, ATRASO_DA_BUSCA_MS);
  const buscaNasMinhas = useDebouncedValue(filtros.minhas.busca, ATRASO_DA_BUSCA_MS);

  const filtro = filtros[aba];
  const {
    receitas,
    filtroLido,
    totalMinhas,
    carregando,
    falhou,
    recarregar,
    salvar,
    remover,
    ocupadas,
  } = useRecipes({
    aba,
    categoria: filtro.categoria,
    busca: aba === 'catalogo' ? buscaNoCatalogo : buscaNasMinhas,
  });
  const mostrarAviso = useToast();

  const guardar = async (id: number, salvaEm?: Date) => {
    try {
      if (await salvar(id, salvaEm)) mostrarAviso('Receita salva em Minhas Receitas');
    } catch (erro) {
      avisarFalha(erro);
    }
  };

  const tirar = async ({ id, salvaEm }: ResumoReceita) => {
    try {
      if (!(await remover(id))) return;
      mostrarAviso('Receita retirada do seu caderno', {
        rotulo: 'Desfazer',
        // Com a data original, a receita volta para a mesma posição da lista.
        aoTocar: () => guardar(id, salvaEm ? new Date(salvaEm) : undefined),
      });
    } catch (erro) {
      avisarFalha(erro);
    }
  };

  const mudarFiltro = (mudanca: Partial<Filtro>) =>
    setFiltros((atual) => ({ ...atual, [aba]: { ...atual[aba], ...mudanca } }));

  const cadernoVazio = aba === 'minhas' && totalMinhas === 0;
  const colunas = aba === 'catalogo' ? colunasDoCatalogo(width, fontScale) : 1;

  const renderCard = (receita: ResumoReceita) =>
    aba === 'catalogo' ? (
      <RecipeCard
        key={receita.id}
        variante="catalogo"
        receita={receita}
        ocupada={ocupadas.has(receita.id)}
        onAbrir={abrirReceita}
        onSalvar={guardar}
        onRemover={() => tirar(receita)}
      />
    ) : (
      <RecipeCard
        key={receita.id}
        variante="minhas"
        receita={receita}
        ocupada={ocupadas.has(receita.id)}
        onAbrir={abrirReceita}
        onEditar={editarReceita}
        onRemover={() => tirar(receita)}
      />
    );

  const estadoSemLista = () => {
    if (falhou) return <ReadError onTentar={recarregar} />;
    if (carregando) return <LoadingState />;
    if (cadernoVazio) {
      return <EmptyNotebook onExplorar={() => setAba('catalogo')} onCriar={criarReceita} />;
    }
    if (filtroLido?.categoria || filtroLido?.busca?.trim()) {
      return <NoResults onLimpar={() => mudarFiltro(SEM_FILTRO)} />;
    }
    return <EmptyCatalog onCriar={criarReceita} />;
  };

  // A grade é montada em linhas porque trocar `numColumns` recriaria a lista inteira,
  // e com ela o campo de busca e as abas, a cada troca de aba.
  return (
    <FlatList
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        {
          paddingLeft: insets.left + spacing.xl,
          paddingRight: insets.right + spacing.xl,
          // A barra de abas flutua sobre o fim da tela.
          paddingBottom: alturaDaBarra + spacing.lg,
        },
      ]}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      data={falhou ? [] : agruparEmLinhas(receitas, colunas)}
      keyExtractor={(linha) => String(linha[0].id)}
      renderItem={({ item: linha }) => (
        <View style={styles.row}>
          {linha.map(renderCard)}
          {/* Mantém a largura dos cards quando a última linha não se completa. */}
          {Array.from({ length: colunas - linha.length }, (_, i) => (
            <View key={i} style={styles.emptyCell} />
          ))}
        </View>
      )}
      ItemSeparatorComponent={Separator}
      ListHeaderComponent={
        <View style={styles.header}>
          <AppHeader />
          <SearchField
            value={filtro.busca}
            placeholder={PLACEHOLDERS[aba]}
            onChangeText={(busca) => mudarFiltro({ busca })}
          />
          <ShelfTabs ativa={aba} totalMinhas={totalMinhas} onMudar={setAba} />
          {!cadernoVazio && (
            <CategoryFilter
              opcoes={OPCOES_DE_CATEGORIA}
              selecionada={filtro.categoria}
              onSelecionar={(categoria) => mudarFiltro({ categoria })}
            />
          )}
        </View>
      }
      ListEmptyComponent={estadoSemLista()}
      ListFooterComponent={
        // Sem receitas na lista (busca ou filtro sem resultado) o aviso só atrapalha.
        aba === 'minhas' && !cadernoVazio && !carregando && !falhou && receitas.length > 0 ? (
          <View style={styles.footer}>
            <CatalogNotice />
          </View>
        ) : undefined
      }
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
    paddingBottom: spacing.lg,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  emptyCell: {
    flex: 1,
  },
  separator: {
    height: spacing.md,
  },
  footer: {
    paddingTop: spacing.md,
  },
});
