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
import { AuthProvider, SinalDaSessao, useAuth } from '@/features/auth/auth-provider';
import { PerguntaDeAdocao } from '@/features/auth/components/pergunta-de-adocao';
import { PreparoVigia } from '@/features/cook-mode/preparo-vigia';
import { AnimatedSplash } from '@/features/splash/animated-splash';
import { SinalDoBanco } from '@/features/splash/banco-pronto';
import { useAppReady } from '@/features/splash/use-app-ready';
import { SincronizacaoProvider } from '@/features/sync/sincronizacao-provider';
import { colors, navigationTheme, typography } from '@/theme';

SplashScreen.preventAutoHideAsync();

/** A splash nativa só sai quando a animada já está desenhada por cima, para não haver salto. */
const ocultarSplashNativa = () => {
  SplashScreen.hideAsync().catch(() => {});
};

export const unstable_settings = {
  anchor: '(tabs)',
};

function Rotas() {
  const { carregando, sessao, usuario, naNuvem } = useAuth();
  // A splash cobre este instante; sem a sessão não dá para saber para onde ir.
  if (carregando) return null;

  const temSessao = sessao !== null;

  return (
    <Stack
      screenOptions={{
        headerBackButtonDisplayMode: 'minimal',
        headerShadowVisible: false,
        headerTintColor: colors.chocolate,
        headerTitleStyle: typography.headerTitle,
      }}>
      {/* Sem sessão só existem login e cadastro; com sessão (conta ou sem conta), só o app. */}
      <Stack.Protected guard={!temSessao}>
        <Stack.Screen name="(auth)/login" options={{ headerShown: false, title: 'Entrar' }} />
        <Stack.Screen
          name="(auth)/cadastro"
          options={{ headerShown: false, title: 'Criar conta' }}
        />
        <Stack.Protected guard={naNuvem}>
          <Stack.Screen
            name="(auth)/recuperar-senha"
            options={{ headerShown: false, title: 'Recuperar senha' }}
          />
        </Stack.Protected>
      </Stack.Protected>
      <Stack.Protected guard={temSessao}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false, title: 'Início' }} />
        {/* A Bancada e o formulário desenham o próprio cabeçalho. */}
        <Stack.Screen name="receita/nova" options={{ headerShown: false, title: 'Nova receita' }} />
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
        <Stack.Screen name="lixeira" options={{ headerShown: false, title: 'Lixeira' }} />
        {/* Editar perfil e trocar senha só existem para quem tem conta. */}
        <Stack.Protected guard={usuario !== null}>
          <Stack.Screen
            name="perfil/editar"
            options={{ headerShown: false, title: 'Editar perfil' }}
          />
          <Stack.Screen
            name="perfil/senha"
            options={{ headerShown: false, title: 'Alterar senha' }}
          />
        </Stack.Protected>
      </Stack.Protected>
      {/* Abrem com ou sem sessão. Ficam por último para não virarem a tela inicial. */}
      <Stack.Screen name="termos" options={{ headerShown: false, title: 'Termos de uso' }} />
      <Stack.Screen
        name="privacidade"
        options={{ headerShown: false, title: 'Política de privacidade' }}
      />
    </Stack>
  );
}

export default function RootLayout() {
  const { pronto, fontesResolvidas, marcarBancoPronto, marcarSessaoPronta } = useAppReady();
  // Só a abertura a frio tem splash: o estado vive no layout raiz, que não remonta ao voltar do segundo plano.
  const [splashVisivel, setSplashVisivel] = useState(true);
  // O app (banco, sessão, rotas) só monta depois que a animação da splash começou: montá-lo antes
  // ocupa o JS e a animação podia ficar parada no primeiro quadro.
  const [splashIniciada, setSplashIniciada] = useState(false);

  return (
    <GestureHandlerRootView style={styles.root}>
      {fontesResolvidas && splashIniciada && (
        <ThemeProvider value={navigationTheme}>
          <StatusBar style="dark" />
          <Suspense fallback={<DatabaseLoading />}>
            <SQLiteProvider databaseName={NOME_DO_BANCO} onInit={prepararBanco} useSuspense>
              <ToastProvider>
                <SinalDoBanco onPronto={marcarBancoPronto} />
                <AuthProvider>
                  <SinalDaSessao onPronta={marcarSessaoPronta} />
                  <SincronizacaoProvider>
                    <Rotas />
                    <PerguntaDeAdocao />
                    <PreparoVigia />
                  </SincronizacaoProvider>
                </AuthProvider>
              </ToastProvider>
            </SQLiteProvider>
          </Suspense>
        </ThemeProvider>
      )}
      {splashVisivel && (
        <AnimatedSplash
          pronto={pronto}
          fontesResolvidas={fontesResolvidas}
          onDesenhada={() => {
            ocultarSplashNativa();
            setSplashIniciada(true);
          }}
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
