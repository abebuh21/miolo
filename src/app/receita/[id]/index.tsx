import { useLocalSearchParams } from 'expo-router';

import { ProvisionalRecipe } from '@/features/recipes/components/provisional-recipe';

// TODO(bancada): rota provisória; a Bancada substitui este conteúdo.
export default function ReceitaScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return <ProvisionalRecipe id={id} aviso="Em breve você vai preparar esta receita na Bancada." />;
}
