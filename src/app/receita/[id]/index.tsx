import { useLocalSearchParams } from 'expo-router';

import { BenchScreen } from '@/features/bench/components/bench-screen';

export default function ReceitaScreen() {
  const { id, quantidade } = useLocalSearchParams<{ id: string; quantidade?: string }>();

  return <BenchScreen id={Number(id)} quantidade={quantidade} />;
}
