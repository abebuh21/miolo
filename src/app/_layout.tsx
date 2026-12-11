import { Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { SQLiteProvider } from 'expo-sqlite';
import { StatusBar } from 'expo-status-bar';
import { Suspense, useState } from 'react';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { DatabaseLoading } from '@/components/database-loading';
import { ToastProvider } from '@/components/toast';
import { NOME_DO_BANCO, prepararBanco } from '@/db/init';
import { AnimatedSplash } from '@/features/splash/animated-splash';
import { SinalDoBanco } from '@/features/splash/banco-pronto';
import { useAppReady } from '@/features/splash/use-app-ready';
import { colors, navigationTheme, typography } from '@/theme';

SplashScreen.preventAutoHideAsync();

/** A splash nativa só sai quando a animada já está desenhada por cima, para não haver salto. */
const ocultarSplashNativa = () => {
  SplashScreen.hideAsync().catch(() => {});
};

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const { pronto, fontesResolvidas, marcarBancoPronto } = useAppReady();
  // Só a abertura a frio tem splash: o estado vive no layout raiz, que não remonta ao voltar do segundo plano.
  const [splashVisivel, setSplashVisivel] = useState(true);

  return (
    <GestureHandlerRootView style={styles.root}>
      {fontesResolvidas && (
        <ThemeProvider value={navigationTheme}>
          <StatusBar style="dark" />
          <Suspense fallback={<DatabaseLoading />}>
            <SQLiteProvider databaseName={NOME_DO_BANCO} onInit={prepararBanco} useSuspense>
              <ToastProvider>
                <SinalDoBanco onPronto={marcarBancoPronto} />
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
      )}
      {splashVisivel && (
        <AnimatedSplash
          pronto={pronto}
          fontesResolvidas={fontesResolvidas}
          onDesenhada={ocultarSplashNativa}
          onTerminar={() => setSplashVisivel(false)}
        />
      )}
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
