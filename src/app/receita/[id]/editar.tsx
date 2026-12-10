import { useLocalSearchParams } from 'expo-router';

import { ProvisionalRecipe } from '@/features/recipes/components/provisional-recipe';

// TODO(formulario): rota provisória; o formulário de edição substitui este conteúdo.
export default function EditarReceitaScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return <ProvisionalRecipe id={id} aviso="Em breve você vai editar esta receita aqui." />;
}
