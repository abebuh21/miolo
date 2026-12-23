# Medidas caseiras

Três lugares do app convertem medidas com as mesmas regras: a **Bancada** (modo "Medidas caseiras"), a **Calculadora** (aba) e a **gaveta do conversor** do Mão na massa. Tudo mora em `src/features/measures/`, sem React nem banco. As telas só escolhem o que mostrar.

| Arquivo | O que faz |
| :-- | :-- |
| `units.ts` | As unidades e o volume de cada uma, em ml |
| `densities.ts` | A tabela de densidades e a fonte de cada valor |
| `find-density.ts` | Liga o nome de um ingrediente a uma linha da tabela |
| `convert.ts` | A conta: devolve as quatro caixas do conversor |
| `number-rule.ts` | A regra única de escrita dos números |
| `format.ts` | O texto na tela ("6⅔ col. sopa", "≈ 91 g") |
| `spoken.ts` | O texto para leitor de tela ("um terço de xícara") |
| `home-measure.ts` | Escolhe a medida caseira de um ingrediente da Bancada |

## Unidades

| Unidade | Valor |
| :-- | :-- |
| g | peso |
| ml | 1 ml |
| xícara | 240 ml |
| colher de sopa | 15 ml |
| colher de chá | 5 ml |

Os volumes são fixos em `ML_POR_UNIDADE` (`units.ts`), o único lugar que os define. A xícara é a de 240 ml, e a nota "Valores aproximados · 1 xícara = 240 ml" da Bancada lê esse mesmo valor.

## A conta

`converter` recebe valor, unidade e nome do ingrediente e devolve as quatro caixas: colher de sopa, colher de chá, xícara e uma quarta, que é **Peso** quando a entrada é volume (100 ml de óleo vegetal ≈ 91 g) e **Volume** quando a entrada é peso (10 g de fermento biológico seco ≈ 15 ml). Tudo passa por ml: peso vira volume dividindo pela densidade, e volume vira peso multiplicando.

| Entrada | Resultado |
| :-- | :-- |
| Valor vazio, zero, negativo ou que não é número | Sem conta. A Calculadora mostra traços e "Digite um valor maior que zero." |
| `un` (ovos, por exemplo) e `pitada` | Ficam fora da conversão, como no RF08 |
| Volume, ingrediente com densidade | As quatro caixas. A quarta é o peso |
| Volume, ingrediente sem densidade | As três caixas de volume. A quarta fica com traço |
| Peso, ingrediente com densidade | As quatro caixas. A quarta é o volume |
| Peso, ingrediente sem densidade | Não dá para converter. A Calculadora avisa "Não sei o peso de {ingrediente}. Use ml, xícara ou colher." |

O que passa pela densidade é sempre aproximado e leva o "≈".

## Como os números são escritos

A regra é uma só, em `REGRA_DE_NUMEROS` (`number-rule.ts`). O texto da tela e o texto falado leem dela.

- **Fração:** o valor vira fração quando está a até 0,02 de uma destas: 1/16, 1/8, 1/4, 1/3, 1/2, 2/3, 3/4 (ou de um inteiro). Exemplos: 6⅔, ⅓, 1½. Frações sem símbolo no Unicode saem empilhadas, como ¹⁄₁₆.
- **Decimal:** o que não cabe numa fração vira decimal com vírgula, com uma casa abaixo de 10 e nenhuma a partir de 10 (0,4; 12,3 vira 12). Um valor minúsculo nunca aparece como zero.
- **g e ml:** não usam fração, só inteiro ou decimal pela mesma regra de casas.
- **"≈":** aparece sempre que o que se lê difere do valor de verdade, e também em tudo o que passou pela densidade. Na Bancada ele é omitido (`semAproximacao`), porque a nota de rodapé já avisa.
- **Plural:** segue o número escrito. "1,004 xícara" é "1 xícara".
- **Texto falado:** "um terço de xícara", "seis colheres de sopa e dois terços", "cerca de noventa e um gramas". Números acima de 999 saem em algarismos.

## Densidades

A tabela fica em `densities.ts`. Cada linha tem o nome, apelidos, a densidade em g/ml, a fonte e o campo `conferido`.

**De onde vêm os valores**

| Fonte | O que é |
| :-- | :-- |
| `prototipo` | Valor fixado no protótipo do Figma: farinha de trigo 120 g, açúcar refinado 180 g, manteiga 200 g e leite 240 g por xícara; óleo vegetal (100 ml ≈ 91 g); fermento (10 g ≈ 15 ml) |
| `king-arthur` | A tabela "Ingredient Weight Chart", da King Arthur Baking. A densidade é gramas ÷ ml, com 1 xícara americana = 236,588 ml. É uma fonte estrangeira de um fabricante, não a tabela brasileira |
| `definicao` | Água: 1 ml pesa 1 g |

A linha da fonte nem sempre é o produto brasileiro. O fubá, por exemplo, usa "Cornmeal (whole)", o requeijão usa a linha do cream cheese e o molho de tomate usa a do pizza sauce. Onde o guia de trocas e a King Arthur divergem, vale a fonte: arroz branco 198 g por xícara (o guia diz 190 g) e quinoa 177 g (o guia diz 170 g). Os comentários de `densities.ts` dizem qual linha foi usada em cada caso.

**Ingrediente sem densidade fica sem densidade de propósito**, em vez de receber um valor sem fonte. Do guia de trocas, ficaram sem linha na King Arthur (e por isso fora da Calculadora): margarina, fermento fresco, canela, vinagre, gelatina, páprica, feijão, lentilha, grão-de-bico, farinha de mandioca, goma de tapioca, caldo de carne, ervas frescas e doces como doce de leite e goiabada. Carnes, legumes em pedaços, massas secas e folhas também não entram: ninguém mede esses ingredientes em xícara.

**Como o nome de uma receita acha a linha** (`find-density.ts`): ignora caixa, acento, espaços sobrando e o que vem entre parênteses ("Açúcar (calda)"), e tira palavras de estado no fim ("manteiga gelada", "leite morno") e "em temperatura ambiente". Só vale o nome inteiro ou um apelido: "leite condensado" não vira "leite".

### Pendente

- **Conferir os valores numa balança (#45).** Nenhum valor foi pesado: todos estão com `conferido: false`. Quem pesar troca para `true`.
- **Fonte definitiva e licença (#45).** Hoje a tabela depende de uma fonte estrangeira de um fabricante. A tabela brasileira (TACO/IBGE) segue como candidata, com a licença ainda por confirmar.
- Sem linha na tabela, por falta de fonte: doce de leite, farinha de mandioca, goiabada, chocolate em pó, granulado, suco de laranja e feijões cozidos, entre outros.

## Na Bancada

O seletor **Original | Medidas caseiras** troca a escrita das quantidades depois da escala (×2 etc.). `medidaCaseiraDe` escolhe a unidade pelo volume do ingrediente:

| Volume | Unidade |
| :-- | :-- |
| menos de 15 ml | colher de chá |
| de 15 a 60 ml | colher de sopa |
| mais de 60 ml | xícara |

Os limites são `LIMITE_COLHER_DE_CHA_ML` e `LIMITE_COLHER_DE_SOPA_ML`, em `home-measure.ts`. O volume é arredondado a 0,1 ml antes de comparar, para 10 g de fermento (14,99 ml) virar 1 col. sopa e não 3 col. chá.

Ficam como estão, sem conversão: `un`, pitada, "a gosto", unidades que já são caseiras (xícara e colheres) e ingredientes em g sem densidade. O modo vale só enquanto a Bancada está aberta, começa sempre em Original e não é gravado. Mais detalhes em [`bancada.md`](bancada.md#medidas-caseiras).

## Na Calculadora

Resumo (as telas e o comportamento estão em [`rotas.md`](rotas.md#a-calculadora)):

- Começa em Óleo vegetal, 100, ml, e não lembra nada ao reabrir o app.
- Valor com vírgula ou ponto, até 8 caracteres. Vazio mostra traços; zero, negativo ou texto inválido mostram traços e a mensagem de valor inválido.
- A escolha de ingrediente lista os da tabela de densidades que têm ícone (sem densidade não há peso), em ordem alfabética, com busca por nome e apelidos e filtro por categoria (Laticínios, Gorduras, Farinhas, Fermentos, Açúcares, Chocolates, Grãos e massas e Frutas). Os ingredientes do guia de trocas que se medem por volume estão todos na lista. Ingrediente digitado à mão não aparece.
- A unidade que a escolha pré-seleciona é ml para líquidos (leite, leitelho, leite de coco, óleo vegetal, azeite, água, mel, melado, molho de tomate e essência de baunilha) e g para o resto (`default-unit.ts`).
- A "Referência rápida" lê da mesma tabela o peso de 1 xícara de farinha de trigo, açúcar refinado, manteiga e leite.

## Na gaveta do Mão na massa

A gaveta usa o mesmo conversor, sem a "Referência rápida" nem a busca. Os ingredientes dela são os da receita que têm densidade conhecida, com a quantidade na escala do preparo e na unidade da receita (g, ml, xícara ou colher). Ficam de fora os sem densidade, os em `un` e `pitada` e os "a gosto". Ver [`preparo-ativo.md`](preparo-ativo.md#gaveta-do-conversor).

## Como acrescentar um ingrediente

1. Acrescente uma linha em `DENSIDADES`, com a fonte e `conferido: false`. Se a linha da fonte não for o produto de verdade, diga no comentário.
2. Para que ele apareça na escolha da Calculadora, o ingrediente precisa de ícone (o mesmo das trocas, achado pelo nome).
3. Rode `npm test`. O teste de `find-density.test.ts` confere nomes e apelidos repetidos.
