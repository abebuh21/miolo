# Medidas caseiras e conversor (RF25, RF26, RF27)

> **Planejado (v1.5).** Nada disto existe no app ainda: é a regra que a Bancada em medidas caseiras, a Calculadora e a gaveta do Mão na massa vão compartilhar (issues #45, #47, #48 e #54). Os exemplos vêm do protótipo do Figma (fluxo G) e das issues.

A conversão é uma regra única, em funções puras, sem tela e sem banco. Ela nunca grava nada: a receita guarda sempre a quantidade original (RN10).

## Unidades

| Unidade | Valor |
| :-- | :-- |
| g | grama |
| ml | mililitro |
| xícara | 240 ml |
| colher de sopa | 15 ml |
| colher de chá | 5 ml |

Entre as unidades de volume a conta é direta (1 xícara = 16 colheres de sopa = 48 colheres de chá). Entre peso e volume, o que decide é a densidade do ingrediente.

## Regra de conversão

1. A entrada é um valor, uma unidade e um ingrediente.
2. Se a entrada é volume, vira ml pela tabela acima. Se é peso (g), vira ml dividindo pela densidade (g/ml) do ingrediente.
3. A partir dos ml saem as quatro caixas de "Equivale a": colher de sopa, colher de chá, xícara e a quarta, que depende da entrada:
   * entrada em volume: **Peso** (100 ml de óleo → ≈ 91 g);
   * entrada em peso: **Volume** (10 g de fermento → ≈ 15 ml).
4. Na Bancada, a conversão é feita depois do escalonamento (×2 etc.).

### Exemplos do protótipo (para os testes)

| Entrada | Colher de sopa | Colher de chá | Xícara | Quarta caixa |
| :-- | :-- | :-- | :-- | :-- |
| 100 ml de óleo | 6⅔ | 20 | ≈ 0,4 | Peso ≈ 91 g |
| 10 g de fermento | ≈ 1 | ≈ 3 | ≈ 1/16 | Volume ≈ 15 ml |

Os dois "≈ 0,4" e "≈ 1/16" mostram o problema da escrita: veja "Frações e ≈".

## Tabela de densidade

Os valores abaixo são os que já aparecem no protótipo, na "Referência rápida: 1 xícara (240 ml) equivale a". A tela lê a tabela, não valores fixos.

| Ingrediente | Por xícara (240 ml) |
| :-- | :-- |
| Farinha de trigo | ≈ 120 g |
| Açúcar refinado | ≈ 180 g |
| Manteiga | ≈ 200 g |
| Leite | ≈ 240 g |

Os exemplos de óleo (100 ml ≈ 91 g, ou seja, ≈ 0,91 g/ml) e fermento (10 g ≈ 15 ml) também vêm do protótipo.

A tabela deve crescer a partir dos ingredientes do catálogo, do guia de trocas e da "Referência rápida".

**Fonte das densidades:** a definir (#45). Falta decidir entre uma tabela de composição de alimentos e medição própria, e anotar aqui a fonte e a licença. Os valores de exemplo precisam ser conferidos numa balança antes de virarem regra (#45, #56).

## Frações e "≈"

* Frações: ¼, ⅓, ½, ⅔, ¾ e números mistos, como 6⅔.
* "≈" marca o valor aproximado.
* O protótipo mistura "≈ 0,4" (decimal) e "≈ 1/16" (fração com barra). A regra única de escrita é **a definir (#45, #56)**; nenhuma foi escolhida aqui.

## Ingredientes fora da conversão

* **Contáveis** (ovos, "un"): ficam como estão, como no RF08.
* **Sem densidade** (nome livre numa receita criada pelo usuário): na Bancada, ficam na quantidade original. O que a Calculadora mostra para eles (por exemplo, só as conversões de volume e uma mensagem no resto) é a definir (#45).

## Texto falado

Uma função gera o texto para leitor de tela ("um terço de xícara"), para a Bancada e a Calculadora (RNF07).

## Dúvidas em aberto (#45)

* Como ligar o nome digitado numa receita à tabela (normalização, apelidos, busca por palavra)?
* De onde vêm as densidades (tabela de composição de alimentos, medição própria)? Anotar a fonte e a licença.
* Os valores de exemplo do protótipo precisam ser conferidos numa balança.
* Qual regra única para a escrita dos números ("≈ 0,4" e "≈ 1/16")?
* O que mostrar para ingrediente sem densidade?

## Onde aparece

* Bancada, seletor "Original | Medidas caseiras", com a nota "Valores aproximados · 1 xícara = 240 ml" (RF25; ver [`bancada.md`](bancada.md)).
* Calculadora, aba própria (RF26).
* Gaveta do Mão na massa (RF27).
