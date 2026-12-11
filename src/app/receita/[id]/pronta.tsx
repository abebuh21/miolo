import { useLocalSearchParams } from 'expo-router';

import { DoneScreen } from '@/features/cook-mode/components/done-screen';

export default function ProntaScreen() {
  const { id, quantidade, duracaoSeg } = useLocalSearchParams<{
    id: string;
    quantidade?: string;
    duracaoSeg?: string;
  }>();

  return <DoneScreen id={Number(id)} quantidade={quantidade} duracaoSeg={duracaoSeg} />;
}
