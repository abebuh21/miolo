import { Tabs } from 'expo-router';
import { ArrowLeftRight, Book, Calculator, User } from 'lucide-react-native';

import { TabBar } from '@/components/tab-bar';

const ICON_STROKE = 2.75;

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }} tabBar={(props) => <TabBar {...props} />}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Estante',
          tabBarIcon: ({ color, size }) => (
            <Book color={color} size={size} strokeWidth={ICON_STROKE} />
          ),
        }}
      />
      <Tabs.Screen
        name="trocas"
        options={{
          title: 'Trocas',
          tabBarIcon: ({ color, size }) => (
            <ArrowLeftRight color={color} size={size} strokeWidth={ICON_STROKE} />
          ),
        }}
      />
      <Tabs.Screen
        name="calculadora"
        options={{
          title: 'Calculadora',
          tabBarIcon: ({ color, size }) => (
            <Calculator color={color} size={size} strokeWidth={ICON_STROKE} />
          ),
        }}
      />
      <Tabs.Screen
        name="perfil"
        options={{
          title: 'Perfil',
          tabBarIcon: ({ color, size }) => <User color={color} size={size} strokeWidth={ICON_STROKE} />,
        }}
      />
    </Tabs>
  );
}
