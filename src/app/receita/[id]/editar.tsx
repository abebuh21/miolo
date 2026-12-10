import { useLocalSearchParams } from 'expo-router';

import { EditRecipe } from '@/features/recipes/components/RecipeForm';

export default function EditarReceitaScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return <EditRecipe id={Number(id)} />;
}
