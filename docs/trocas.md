# Guia de trocas (RF10)

A aba Trocas lista 48 ingredientes e o que usar no lugar de cada um. Funciona sem internet: os dados e os ícones vão dentro do app.

## Onde está cada coisa

| Arquivo | Conteúdo |
| :-- | :-- |
| `src/features/swaps/data/trocas.json` | A base |
| `src/features/swaps/types.ts` | Tipos e a lista de categorias |
| `src/features/swaps/filter.ts` | Busca, filtro e ordem |
| `assets/icons/trocas` | Um SVG por ingrediente, exportado do Figma (`Troca/...`) |
| `src/features/swaps/icons` | Componentes gerados a partir dos SVGs. Não edite |
| `src/features/swaps/swap-icon.tsx` | Escolhe o ícone pelo `slug` |
| `src/app/(tabs)/trocas.tsx` | A tela |

## Busca e filtros

A busca ignora acentos, maiúsculas e espaços sobrando, e procura no nome do ingrediente e no que dá para usar no lugar (não na dica). Ela se combina com a categoria escolhida. A lista fica em ordem alfabética.

As categorias são as quatro do PRD (Ovos, Gorduras, Laticínios, Fermentos) mais Farinhas, Açúcares, Chocolates, Frutas e Temperos e outros.

## Adicionar uma troca

1. Salve o ícone em `assets/icons/trocas/<slug>.svg`, com 120 × 120. O `slug` é o nome em minúsculas, sem acento, com hífens. Se o SVG exportado do Figma vier com o fundo da página junto, deixe só o grupo `Troca/...`.
2. Rode `npm run icones`, que regenera o mapa de ícones.
3. Acrescente o registro em `trocas.json`:

```json
{
  "id": 49,
  "slug": "canela",
  "nome": "Canela",
  "icone_figma": "Troca/Canela",
  "categoria": "Temperos e outros",
  "referencia": "para cada 1 colher (chá)",
  "trocas": [{ "troca": "¼ de colher (chá) de noz-moscada", "dica": "Mais forte. Use com cuidado." }],
  "origem": "revisar"
}
```

4. Atualize o total em `__tests__/data.test.ts` e rode `npm test`. O teste aponta campo vazio, id ou slug repetido, ícone faltando e categoria desconhecida.

Uma categoria nova entra em `CATEGORIAS_TROCA`, em `types.ts`.

## Conteúdo a revisar

Os registros com `"origem": "revisar"` não vieram do protótipo e ainda precisam ser conferidos na cozinha. Só Ovo, Manteiga e Fermento biológico seco vieram do Figma.
