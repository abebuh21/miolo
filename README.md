# Miolo

Caderno de receitas offline-first para panificação e culinária caseira: escala de receitas, cálculo reverso pelo que você tem na despensa, guia de trocas e modo "Mão na Massa" com timers.

React Native + TypeScript + Expo (Expo Router), pensado para rodar no Expo Go.

## Rodando

```bash
npm install
npx expo start
```

Abra com o app Expo Go (Android/iOS) lendo o QR code.

## Scripts

| Comando | O que faz |
| :-- | :-- |
| `npm start` | Servidor de desenvolvimento |
| `npm run typecheck` | Checagem de tipos |
| `npm run lint` | ESLint |
| `npm test` | Testes unitários (Jest) |

## Estrutura

- `src/app`: rotas (Expo Router). Ver `docs/rotas.md`
  - `(tabs)`: abas Estante (`index`) e Trocas
  - `receita/nova`: tela aberta pelo botão "+"
  - `receita/[id]`: receita e edição (provisórias)
- `src/components`: componentes compartilhados (barra de navegação, cabeçalho, estrutura de tela)
- `src/features`: uma pasta por área (recipes, calculator, bench, cook-mode, swaps, auth, profile, trash). Em `recipes` ficam os tipos, as regras e os componentes da Estante
- `src/db`: banco local (expo-sqlite). Ver `docs/banco-de-dados.md`
- `src/theme`: cores, tipografia, espaçamentos, raios e sombras do design system. As telas importam tudo de `@/theme`
- `docs/PRD.md`: requisitos (v1.2)
- `docs/design`: links e notas do design

## Fluxo de trabalho

Branches curtas a partir de `main` (`feat/rf07-calculo-reverso`), PR com CI verde, issue ligada a um requisito do PRD (RF/RN).

## Pendências importantes

- Conferir a licença da fonte Super Water antes de empacotar no app.
- Decidir onde a conta de usuário vive (local ou serviço de autenticação). Ver PRD, seção 8.
