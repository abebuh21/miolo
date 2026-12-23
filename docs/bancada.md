# Bancada e cálculo de quantidades

A Bancada (`/receita/[id]`) abre ao tocar numa receita. Ela mostra nível, tempo total, o seletor "Quanto você quer fazer?" e os ingredientes recalculados (RF06). A quantidade escolhida vale só enquanto a tela está aberta: nada é gravado no banco.

## Onde está cada coisa

| Arquivo | Conteúdo |
| :-- | :-- |
| `src/features/calculator/scale.ts` | Fator de escala (RN02) e quantidades escaladas |
| `src/features/calculator/format-quantity.ts` | Quantidades e multiplicador em pt-BR |
| `src/features/calculator/reverse.ts` | Cálculo reverso (RF07) |
| `src/features/calculator/discrete-units.ts` | Orientação para itens em unidade (RF08) |
| `src/features/calculator/time.ts` | Tempo total |
| `src/features/bench/desired-quantity.ts` | Limites e leitura da quantidade desejada |
| `src/features/bench/use-scale.ts` | Estado do seletor de rendimento |
| `src/features/bench/use-bench-recipe.ts` | Leitura da receita |
| `src/features/bench/checklist.ts` | Marcar, desmarcar e contar o progresso |
| `src/features/bench/use-checklist.ts` | Marcações por receita e resposta tátil |
| `src/features/bench/checklist-section.tsx` | A seção "Separe na bancada" |
| `src/features/bench/checklist-item.tsx` | Uma linha do checklist |
| `src/features/bench/steps-section.tsx` | A seção "Modo de preparo" |
| `src/features/bench/components/video-card.tsx` | O card "Assistir ao vídeo" |
| `src/features/recipes/video-link.ts` | Confere o link do vídeo e a origem dele |
| `src/features/bench/components/measure-mode-selector.tsx` | O seletor "Original / Medidas caseiras" |
| `src/features/bench/measure-mode.ts` | O tipo do modo e o valor inicial |
| `src/features/measures/home-measure.ts` | Escolhe a medida caseira de um ingrediente |
| `src/features/bench/reverse-calculator-sheet.tsx` | A folha do cálculo reverso |
| `src/features/bench/components` | A tela |

`calculator` só tem funções puras, sem React nem banco.

## Quantidade desejada

- Começa no rendimento base, ou no parâmetro de rota `quantidade` (`/receita/12?quantidade=5,3`).
- Vai de 1 a 999. Aceita fração, com vírgula ou ponto, e o fator não é arredondado.
- Os botões − e + vão para o inteiro anterior ou seguinte: de 5,3 para 5 ou 6.
- Tocar no número permite digitar. Um valor fora do intervalo mostra uma mensagem e mantém o anterior.
- Uma receita com rendimento base menor que 1 abre na base, em ×1.

## Separe na bancada (RF09)

Os ingredientes formam um checklist, com contador ("3 de 9") e barra de progresso. Tocar na caixa ou no nome marca e desmarca; tocar na quantidade abre o cálculo reverso e não mexe na marcação. "Limpar" aparece abaixo da lista quando há algo marcado.

### Resposta tátil (RNF05)

Um toque leve (`impactAsync(Light)`) ao marcar e o de seleção (`selectionAsync`) ao desmarcar. Se o aparelho não tiver suporte, o erro é ignorado. No iPhone, o modo de pouca energia desliga a vibração.

### Onde ficam as marcações

Só na memória: continuam ao mudar o rendimento e ao sair da Bancada e voltar, e somem quando o app é fechado. Não são gravadas no banco por enquanto, para não exigir uma migração nesta etapa. Se a edição da receita mudar a lista de ingredientes, as marcações dela são descartadas, porque o banco pode reaproveitar os ids.

### Medidas caseiras

Abaixo da dica "Toque na quantidade…", o seletor **Original | Medidas caseiras** troca a escrita das quantidades: de "600 g" para "5 xícaras", de "10 g" para "1 col. sopa". As regras completas (unidades, números e densidades) estão em [`medidas.md`](medidas.md). A conversão vem depois da escala (×2 etc.) e usa o módulo `src/features/measures/`: `medidaCaseiraDe` escolhe a unidade, `formatarMedida` escreve (sem o "≈", porque a nota de rodapé já avisa) e `descreverMedida` gera a fala do leitor de tela ("um terço de xícara").

A unidade vem do volume do ingrediente, em ml:

| Volume | Unidade |
| :-- | :-- |
| menos de 15 ml | colher de chá |
| de 15 a 60 ml | colher de sopa |
| mais de 60 ml | xícara |

Os dois limites são constantes em `home-measure.ts` (`LIMITE_COLHER_DE_CHA_ML` e `LIMITE_COLHER_DE_SOPA_ML`). Quantidades em ml são convertidas direto; em g, pela tabela de densidades. Volumes são arredondados a 0,1 ml antes de comparar, para 10 g de fermento (14,99 ml) virar 1 col. sopa e não 3 col. chá.

Ficam como estão, sem conversão: "2 un", pitada, "a gosto", unidades que já são caseiras (xícara e colheres) e ingredientes em g sem densidade na tabela.

- A nota "Valores aproximados · 1 xícara = 240 ml" aparece só neste modo, logo depois da lista.
- O modo vale só enquanto a Bancada da receita está aberta: começa sempre em Original e não é gravado em lugar nenhum.
- O cálculo reverso funciona nos dois modos. O botão da quantidade lê a medida caseira, mas a folha continua pedindo o valor na unidade original da receita.
- "Faltam ingredientes" e o Mão na massa não mudam com o modo e seguem nas unidades originais.

## Modo de preparo

Depois dos ingredientes, a Bancada lista os passos da receita: título "Modo de preparo", a contagem ("6 passos"), a dica "Dê uma olhada antes de começar…" e um cartão por passo, com o número em um círculo rosa, o título e a instrução. O botão "Mão na massa" não faz parte da rolagem: fica fixo na parte de baixo da tela, sempre à mão, e some enquanto o teclado está aberto (por exemplo, ao digitar o rendimento). Atrás dele há um degradê da cor da tela (`footer-fade.tsx`), de transparente em cima a quase opaco embaixo: a lista rola por trás e some antes de chegar ao botão, sem desfoque, para as cores não ganharem tom de cinza.

- Os textos são os da receita, na ordem de `posicao`, e **não escalam**: o "×2" não muda a instrução, igual ao Mão na massa. A duração do passo não aparece aqui.
- Sem passos, a seção some inteira (título e dica) e o botão, que continua fixo, fica desabilitado, com o aviso "Esta receita ainda não tem passos para preparar."
- Para o leitor de tela, a seção é uma lista e cada passo é lido de uma vez ("Passo 1, Misture os secos. …"), sem ler o número em círculo; o título da seção é um cabeçalho.

## Vídeo da receita

Se a receita tem um link de vídeo, o cabeçalho mostra, abaixo da dificuldade e do tempo, o card "Assistir ao vídeo", com o subtítulo "Abre no YouTube" (hosts `youtube.com`, `www.youtube.com`, `m.youtube.com` e `youtu.be`) ou "Abre no navegador" (qualquer outro site). Tocar nele abre o link fora do app, com `Linking.openURL`; se não abrir, um aviso diz "Não deu para abrir o vídeo." Não há player dentro do app.

- Só `http://` e `https://` abrem. O link vem do que a pessoa digitou, do catálogo e da nuvem, então qualquer outro esquema (`javascript:`, `intent:`, `file:`, `tel:`…), link sem esquema, vazio ou com espaços no meio não mostra o card. A conferência é em `video-link.ts`, por expressão regular, e vale na hora de mostrar e de abrir.
- O link não vai para log, nem para a mensagem de erro. O app não usa `canOpenURL`.
- O formulário da receita recusa um link preenchido que não comece com http:// ou https:// (campo vazio continua permitido). A regra fica só no formulário: receitas já salvas ou vindas da nuvem com um link ruim continuam valendo, e só o card some.

## Cálculo reverso (RF07)

"Tenho 500 g de farinha: quanto dá para fazer?" Tocar na quantidade de um ingrediente abre a folha. Só os ingredientes que escalam têm o toque, marcado pela borda tracejada; os que não escalam e os "a gosto" não fazem nada.

### Fórmula (RN02)

```
fator      = quantidade disponível / quantidade base do ingrediente
rendimento = fator × rendimento base
```

Com 500 g numa receita que usa 600 g e rende 8 pães: fator 0,83, rendimento 6,7 pães.

### Unidades

A conversão só acontece dentro da mesma família:

| Ingrediente em | Dá para informar em |
| :-- | :-- |
| g | g ou kg |
| ml | ml ou L |
| xícara, colheres, pitada, un | só a própria unidade |

### Inteiro ou exato

Ninguém assa 6,7 pães, então a resposta principal é o inteiro para baixo: **6 pães (×0,75)**, que usa 90% do que a pessoa tem. "Aplicar à receita" usa esse valor; o exato (6,7) aparece só como informação. Rendimentos medidos em peso ou volume ("2 litros") não são arredondados.

Se o resultado ficar abaixo de 1 ou acima de 999, os limites da Bancada, a folha explica e não deixa aplicar. A escala aplicada não é gravada no banco, e "Voltar à receita base" a desfaz.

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
