import { Baloo2_500Medium } from '@expo-google-fonts/baloo-2/500Medium';
import { Baloo2_600SemiBold } from '@expo-google-fonts/baloo-2/600SemiBold';
import { Baloo2_700Bold } from '@expo-google-fonts/baloo-2/700Bold';
import { Baloo2_800ExtraBold } from '@expo-google-fonts/baloo-2/800ExtraBold';
import { Caprasimo_400Regular } from '@expo-google-fonts/caprasimo/400Regular';
import { useFonts } from 'expo-font';
import { Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { SQLiteProvider } from 'expo-sqlite';
import { StatusBar } from 'expo-status-bar';
import { Suspense, useEffect } from 'react';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { DatabaseLoading } from '@/components/database-loading';
import { ToastProvider } from '@/components/toast';
import { NOME_DO_BANCO, prepararBanco } from '@/db/init';
import { colors, fonts, navigationTheme, typography } from '@/theme';

SplashScreen.preventAutoHideAsync();

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Caprasimo_400Regular,
    Baloo2_500Medium,
    Baloo2_600SemiBold,
    Baloo2_700Bold,
    Baloo2_800ExtraBold,
    [fonts.wordmark]: require('@/assets/fonts/SuperWater.ttf'),
  });
  // Se o carregamento falhar, o app abre mesmo assim, com a fonte do sistema.
  const ready = fontsLoaded || fontError !== null;

  useEffect(() => {
    if (fontError) {
      console.warn('Não foi possível carregar as fontes do Miolo.', fontError);
    }
  }, [fontError]);

  useEffect(() => {
    if (ready) {
      SplashScreen.hideAsync();
    }
  }, [ready]);

  if (!ready) return null;

  return (
    <GestureHandlerRootView style={styles.root}>
      <ThemeProvider value={navigationTheme}>
        <StatusBar style="dark" />
        <Suspense fallback={<DatabaseLoading />}>
          <SQLiteProvider databaseName={NOME_DO_BANCO} onInit={prepararBanco} useSuspense>
            <ToastProvider>
              <Stack
                screenOptions={{
                  headerBackButtonDisplayMode: 'minimal',
                  headerShadowVisible: false,
                  headerTintColor: colors.chocolate,
                  headerTitleStyle: typography.headerTitle,
                }}>
                <Stack.Screen name="(tabs)" options={{ headerShown: false, title: 'Início' }} />
                {/* A Bancada e o formulário desenham o próprio cabeçalho. */}
                <Stack.Screen
                  name="receita/nova"
                  options={{ headerShown: false, title: 'Nova receita' }}
                />
                <Stack.Screen
                  name="receita/[id]/index"
                  options={{ headerShown: false, title: 'Receita' }}
                />
                <Stack.Screen
                  name="receita/[id]/editar"
                  options={{ headerShown: false, title: 'Editar receita' }}
                />
                {/* O preparo e a tela final não têm volta por gesto: sair pede confirmação. */}
                <Stack.Screen
                  name="receita/[id]/preparo"
                  options={{
                    headerShown: false,
                    title: 'Preparo',
                    animation: 'fade',
                    gestureEnabled: false,
                  }}
                />
                <Stack.Screen
                  name="receita/[id]/pronta"
                  options={{
                    headerShown: false,
                    title: 'Receita pronta',
                    animation: 'fade',
                    gestureEnabled: false,
                  }}
                />
              </Stack>
            </ToastProvider>
          </SQLiteProvider>
        </Suspense>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
