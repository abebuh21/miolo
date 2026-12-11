# Bancada e cálculo de quantidades

A Bancada (`/receita/[id]`) abre ao tocar numa receita. Ela mostra nível, tempo total, o seletor "Quanto você quer fazer?" e os ingredientes recalculados (RF06). A quantidade escolhida vale só enquanto a tela está aberta: nada é gravado no banco.

## Onde está cada coisa

| Arquivo | Conteúdo |
| :-- | :-- |
| `src/features/calculator/scale.ts` | Fator de escala (RN02) e quantidades escaladas |
| `src/features/calculator/format-quantity.ts` | Quantidades e multiplicador em pt-BR |
| `src/features/calculator/discrete-units.ts` | Orientação para itens em unidade (RF08) |
| `src/features/calculator/time.ts` | Tempo total |
| `src/features/bench/desired-quantity.ts` | Limites e leitura da quantidade desejada |
| `src/features/bench/use-scale.ts` | Estado do seletor de rendimento |
| `src/features/bench/use-bench-recipe.ts` | Leitura da receita |
| `src/features/bench/components` | A tela |

`calculator` só tem funções puras, sem React nem banco. O cálculo reverso (RF07) vai reaproveitá-las.

## Quantidade desejada

- Começa no rendimento base, ou no parâmetro de rota `quantidade` (`/receita/12?quantidade=5,3`).
- Vai de 1 a 999. Aceita fração, com vírgula ou ponto, e o fator não é arredondado.
- Os botões − e + vão para o inteiro anterior ou seguinte: de 5,3 para 5 ou 6.
- Tocar no número permite digitar. Um valor fora do intervalo mostra uma mensagem e mantém o anterior.
- Uma receita com rendimento base menor que 1 abre na base, em ×1.

## Como as quantidades aparecem

| Unidade | Regra | Exemplos |
| :-- | :-- | :-- |
| g, ml | Inteiro a partir de 10; até uma casa abaixo disso; a partir de 1000, kg ou L com até duas casas | 38 g, 2,6 g, 1,2 kg, 1,25 L |
| xícara e colheres | Quarto mais próximo, em fração; abaixo de 1/8, "1 pitada" | 1/4 xícara, 1 1/2 xícaras, 2 colheres de sopa |
| pitada | Arredonda para cima, no mínimo 1 | 2 pitadas |
| un | Até duas casas | 2 un, 0,75 un |
| sem quantidade | | a gosto |

Ingredientes que não escalam mostram a quantidade original e o rótulo "não muda com o rendimento".

## Itens em unidade (RF08)

Quando o valor não é inteiro, a linha ganha uma orientação.

| Ingrediente | Equivalência | Exemplo |
| :-- | :-- | :-- |
| Ovo | 50 g por unidade, batido | Ovos: 0,6 un (≈ 30 g batido) |
| Gema | 20 g por unidade | Gemas: 1,5 un (≈ 30 g de gema) |
| Clara | 30 g por unidade | Claras: 0,5 un (≈ 15 g de clara) |
| Qualquer outro | Inteiro mais próximo, no mínimo 1 | ≈ 3 un |

Os pesos são estimativas para um ovo de tamanho médio. O nome é reconhecido pela primeira palavra, sem diferenciar maiúsculas e acentos; "ovo de codorna" conta como item comum. Para acrescentar uma equivalência, inclua uma linha em `EQUIVALENCIAS`, em `discrete-units.ts`.
