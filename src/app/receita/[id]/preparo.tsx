import { useLocalSearchParams } from 'expo-router';

import { CookScreen } from '@/features/cook-mode/components/cook-screen';

export default function PreparoScreen() {
  const { id, quantidade } = useLocalSearchParams<{ id: string; quantidade?: string }>();

  return <CookScreen id={Number(id)} quantidade={quantidade} />;
}
