# Splash animada

A primeira tela do app (RF15). Tem duas camadas, para a troca entre elas não dar salto.

## Como funciona

| Camada | O que é |
|---|---|
| Splash nativa | Do `expo-splash-screen`, configurada em `app.json`: fundo Morango `#D96868` e o mascote (`assets/images/splash-icon.png`). Aparece até o JavaScript carregar |
| Splash animada | `src/features/splash/animated-splash.tsx`, desenhada por cima do app com o mesmo fundo. É ela que anima o mascote, o nome e o lema |

A nativa só sai (`SplashScreen.hideAsync()`) no `onLayout` da animada, quando ela já está desenhada. O layout raiz (`src/app/_layout.tsx`) monta o app por baixo e remove a splash quando a saída termina.

## Sem salto entre as duas

A animada começa com o mascote no **centro da tela, com a largura da nativa** (200 no iOS e 160 no Android, os `imageWidth` do `app.json`; a constante `LARGURA_NATIVA` precisa acompanhá-los). Só depois ele cresce até o tamanho do Figma e sobe para o lugar. Os utensílios do fundo entram em fade, porque não existem na nativa.

No Android 12 ou mais novo, o sistema recorta o ícone da splash nativa num círculo; por isso a largura lá é menor.

## Tempos

Ficam em `src/features/splash/splash-timing.ts`, uma lógica pura com testes.

| Regra | Valor |
|---|---|
| Mínimo | 3 s, a duração da animação (RF15 e protótipo do Figma) |
| Mínimo com "reduzir movimento" | 1,2 s |
| Máximo | 4 s: se fontes ou banco demorarem mais, a splash sai e o app mostra o que der |
| Saída | `max(início + mínimo, pronto)`, nunca depois de `início + máximo`, seguida de um fade de 0,3 s |

"Pronto" é o que `use-app-ready.ts` junta: as fontes (Caprasimo e Baloo 2) e o banco. O sinal do banco vem do `SinalDoBanco`, um componente dentro do `SQLiteProvider`, que só monta depois das migrações.

## Linha do tempo

A coreografia é própria, em movimento contínuo e com molas (reanimated), em vez de repetir os quadros do protótipo do Figma, que davam uma sensação de passos separados. Os tempos ficam na constante `ENTRADA` de `animated-splash.tsx`.

| ms | O que acontece |
|---|---|
| 0 | O mascote está no centro, como na splash nativa. Os utensílios aparecem em fade |
| 150 | O mascote sobe e cresce até o lugar, com uma mola só |
| 800 | As letras do nome pulam uma a uma, da esquerda para a direita (M, i, o, l, o), a cada 85 ms |
| 1450 | As quatro faíscas abrem girando um pouco, uma a cada 110 ms |
| 1500 | O lema sobe e aparece |
| 1750 | O mascote dá um pulinho e pisca |

Depois disso, a tela fica parada até o fim do tempo mínimo e sai com um fade. Não há som nem vibração. Com "reduzir movimento", nada disso acontece: só o quadro final, em fade curto.

## Quando algo falha

- **Fonte falhou:** `erro` fica verdadeiro, o aviso vai para o registrador (`registrarAviso`, em `src/lib/log.ts`) e o app abre com a fonte do sistema. O lema só aparece depois que a fonte resolve.
- **Banco lento:** a splash sai em 4 s e a tela de carregamento do banco aparece por baixo até ele ficar pronto.
- **Banco falhou:** o erro sobe para a tela de erro do Expo Router, que já substitui o layout, e a splash some junto.

## O nome "Miolo"

O nome vem de um desenho em curvas, uma letra por caminho (`art/nome-miolo.tsx`, a partir de `assets/brand/splash/nome.svg`). O app não carrega a fonte Super Water; a situação da licença está em `docs/licencas.md`.

## Como testar

- **Abertura a frio:** feche o app por completo e abra de novo.
- **Banco lento:** coloque temporariamente `await new Promise((r) => setTimeout(r, 7000));` no começo de `prepararBanco` (`src/db/init.ts`). A splash deve sair em cerca de 4 s. Remova depois.
- **Falha de fonte:** acrescente temporariamente uma fonte com uma URL que não existe em `useFonts` (`use-app-ready.ts`). O app deve abrir e avisar no console. Remova depois.
- **Reduzir movimento:** ligue "Reduzir movimento" (iOS: Acessibilidade > Movimento) ou "Remover animações" (Android). Deve aparecer só o quadro final, por cerca de 1,2 s.
- **Voltar do segundo plano:** a splash não reaparece. O estado dela vive no layout raiz, que não remonta.
- **Splash nativa:** no Expo Go ela é a do próprio Expo. Para ver a do Miolo, use um build de desenvolvimento (`npx expo run:android`, `npx expo run:ios` ou `eas build --profile development`).
