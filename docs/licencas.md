# Licenças de terceiros

O Miolo é "todos os direitos reservados" (ver [`LICENSE`](../LICENSE)). O que está abaixo é de terceiros e continua sob a licença de cada um.

## Fontes e ícones

| Item | Onde é usado | Licença | Origem |
| :-- | :-- | :-- | :-- |
| Caprasimo | títulos | SIL OFL 1.1 | Google Fonts, pelo pacote `@expo-google-fonts/caprasimo` |
| Baloo 2 | texto e números | SIL OFL 1.1 | Google Fonts, pelo pacote `@expo-google-fonts/baloo-2` |
| Lucide | ícones de interface | ISC (parte dos ícones vem do Feather, MIT) | `lucide-react-native` |
| Expo e React Native | base do app | MIT | ver a tabela abaixo |

O texto de cada licença vai junto do pacote, em `node_modules/<pacote>/`.

## Dependências diretas

Lido do campo `license` de cada `node_modules/*/package.json`, para o que está em `package.json`.

| Pacote | Licença |
| :-- | :-- |
| `@expo-google-fonts/baloo-2` | MIT (pacote) e OFL-1.1 (fonte) |
| `@expo-google-fonts/caprasimo` | MIT (pacote) e OFL-1.1 (fonte) |
| `@expo/ui` | MIT |
| `@react-native-async-storage/async-storage` | MIT |
| `expo` | MIT |
| `expo-audio` | MIT |
| `expo-constants` | MIT |
| `expo-crypto` | MIT |
| `expo-device` | MIT |
| `expo-file-system` | MIT |
| `expo-font` | MIT |
| `expo-glass-effect` | MIT |
| `expo-haptics` | MIT |
| `expo-image` | MIT |
| `expo-image-picker` | MIT |
| `expo-keep-awake` | MIT |
| `expo-linking` | MIT |
| `expo-notifications` | MIT |
| `expo-router` | MIT |
| `expo-secure-store` | MIT |
| `expo-splash-screen` | MIT |
| `expo-sqlite` | MIT |
| `expo-status-bar` | MIT |
| `expo-symbols` | MIT |
| `expo-system-ui` | MIT |
| `expo-web-browser` | MIT |
| `firebase` | Apache-2.0 |
| `lucide-react-native` | ISC |
| `react` | MIT |
| `react-native` | MIT |
| `react-native-gesture-handler` | MIT |
| `react-native-reanimated` | MIT |
| `react-native-safe-area-context` | MIT |
| `react-native-screens` | MIT |
| `react-native-svg` | MIT |
| `react-native-worklets` | MIT |

Só no desenvolvimento:

| Pacote | Licença |
| :-- | :-- |
| `@types/jest` | MIT |
| `@types/react` | MIT |
| `eslint` | MIT |
| `eslint-config-expo` | MIT |
| `jest` | MIT |
| `jest-expo` | MIT |
| `typescript` | Apache-2.0 |

## Modelo inicial do Expo

O projeto nasceu do modelo do Expo, e alguns arquivos ainda vêm dele (por exemplo, `scripts/reset-project.js` e `assets/expo.icon`). Eles são distribuídos sob a licença abaixo:

```
The MIT License (MIT)

Copyright (c) 2015-present 650 Industries, Inc. (aka Expo)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Super Water

Fonte usada no desenho do nome "Miolo".

- **Autor:** All Super Font.
- **Fontes consultadas em 12/12/2026:** fontspace.com e cufonfonts.com dizem "grátis para uso pessoal e comercial"; whatfontis.com diz "uso pessoal". A página do Dafont onde a fonte foi baixada não pôde ser conferida.
- **Decisão:** a fonte **não é carregada pelo app**. O nome vem de desenhos em SVG (`assets/brand/`), convertidos em componentes, e o arquivo `.ttf` não fica no repositório.
- **Em aberto:** as fontes divergem sobre o uso comercial, e o SVG reproduz o desenho das letras. Antes de um uso comercial, confirmar a licença com o autor.
