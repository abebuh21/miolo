# Rotas

Navegação com Expo Router: cada arquivo em `src/app` é uma tela.

| Rota | Arquivo | Situação |
| :-- | :-- | :-- |
| `/` | `(tabs)/index.tsx` | Estante: catálogo e Minhas Receitas |
| `/trocas` | `(tabs)/trocas.tsx` | Provisória (Guia de Trocas) |
| `/receita/nova` | `receita/nova.tsx` | Provisória (formulário de cadastro) |
| `/receita/[id]` | `receita/[id]/index.tsx` | Provisória (Bancada) |
| `/receita/[id]/editar` | `receita/[id]/editar.tsx` | Provisória (formulário de edição) |

## Rotas provisórias

Existem para a navegação já funcionar. Cada issue que construir a tela definitiva troca o conteúdo do arquivo e mantém o caminho.

- `/receita/[id]`: mostra só o título da receita. Abre ao tocar em um card da Estante. Marcada com `TODO(bancada)`.
- `/receita/[id]/editar`: mostra só o título. Abre pelo lápis, que existe apenas nas receitas criadas pelo usuário (RN04). Marcada com `TODO(formulario)`.
- `/receita/nova`: tela de aviso. Abre pelo botão "+" e pelos botões "Criar minha receita".

As duas rotas com `[id]` usam o componente `ProvisionalRecipe`, em `src/features/recipes/components`. Ele pode ser apagado quando nenhuma das duas precisar mais dele.

A tela de edição definitiva precisa continuar recusando receitas do catálogo: a rota pode ser aberta por um link direto, sem passar pelo card.
