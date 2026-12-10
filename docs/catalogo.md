# Base de dados do catálogo do Miolo (v1)

32 receitas nativas, uma para cada ícone `Receita/...` do Figma (componentes em "Ícones de Receitas (Catálogo)"). Este arquivo e o `catalogo.json` têm o mesmo conteúdo; o JSON é o que o app deve carregar.

## Convenções

- **Categoria:** `paes`, `tortas`, `bolos`, `doces`, `outros` (mesmos valores do banco, issue #2).
- **Nível:** `facil`, `medio`, `dificil`. **Tempo total** em minutos, incluindo descansos e fermentações.
- **Ícone:** o campo `icone` é o nome do arquivo SVG em `icones/` (sem extensão) e também a chave que o app usa para escolher a ilustração.
- **Unidades** (as mesmas do PRD): g, ml, un, colher de sopa, colher de chá, xícara, pitada. Quantidade em número decimal.
- **escala:** `true` se o ingrediente cresce com o rendimento. `false` para sal de acabamento, enfeites e pitadas.
- **duracao_seg:** só nos passos com timer (em segundos). Passos sem timer ficam `null`.
- **Origem:** todas `nativa`. Receita nativa é somente leitura (RN04).
- As quantidades são uma base razoável para o app, mas devem ser testadas na cozinha antes do lançamento.

## Resumo

| # | Receita | Categoria | Nível | Tempo | Rendimento | Ícone |
|---|---|---|---|---|---|---|
| 1 | Pão de leite macio | Pães | Fácil | 2 h | 8 pães | `pao-de-leite-macio` |
| 2 | Pão francês | Pães | Médio | 4 h | 8 pães | `pao-frances` |
| 3 | Pão de queijo | Pães | Fácil | 1 h | 25 bolinhas | `pao-de-queijo` |
| 4 | Pão integral | Pães | Médio | 3 h | 1 pão (forma média) | `pao-integral` |
| 5 | Pão de fermentação natural | Pães | Difícil | 19 h | 1 pão | `pao-de-fermentacao-natural` |
| 6 | Focaccia | Pães | Fácil | 3 h | 1 forma retangular (12 pedaços) | `focaccia` |
| 7 | Pão de batata | Pães | Fácil | 2 h 30 min | 10 pães | `pao-de-batata` |
| 8 | Broa de milho | Pães | Fácil | 1 h | 12 broas | `broa-de-milho` |
| 9 | Rosca doce | Pães | Médio | 3 h | 1 rosca grande | `rosca-doce` |
| 10 | Pão de hambúrguer | Pães | Fácil | 2 h 40 min | 8 pães | `pao-de-hamburguer` |
| 11 | Bolo de cenoura | Bolos | Fácil | 1 h | 1 forma média (12 fatias) | `bolo-de-cenoura` |
| 12 | Bolo de fubá | Bolos | Fácil | 1 h | 1 forma média (12 fatias) | `bolo-de-fuba` |
| 13 | Bolo de chocolate | Bolos | Fácil | 1 h 10 min | 1 forma média (12 fatias) | `bolo-de-chocolate` |
| 14 | Bolo de laranja | Bolos | Fácil | 1 h | 1 forma média (12 fatias) | `bolo-de-laranja` |
| 15 | Bolo de banana | Bolos | Fácil | 1 h | 1 forma média (12 fatias) | `bolo-de-banana` |
| 16 | Bolo de limão | Bolos | Fácil | 1 h 5 min | 1 forma média (12 fatias) | `bolo-de-limao` |
| 17 | Bolo formigueiro | Bolos | Fácil | 1 h | 1 forma média (12 fatias) | `bolo-formigueiro` |
| 18 | Cupcake | Bolos | Fácil | 55 min | 12 cupcakes | `cupcake` |
| 19 | Torta de limão | Tortas | Médio | 4 h | 1 forma de torta (8 fatias) | `torta-de-limao` |
| 20 | Torta de maçã | Tortas | Médio | 1 h 30 min | 1 forma média (8 fatias) | `torta-de-maca` |
| 21 | Quiche de queijo | Tortas | Médio | 1 h 15 min | 1 forma de 24 cm (8 fatias) | `quiche-de-queijo` |
| 22 | Torta de frango | Tortas | Fácil | 1 h 40 min | 1 forma média (8 fatias) | `torta-de-frango` |
| 23 | Brigadeiro | Doces | Fácil | 45 min | 30 brigadeiros | `brigadeiro` |
| 24 | Beijinho | Doces | Fácil | 45 min | 30 beijinhos | `beijinho` |
| 25 | Pudim de leite | Doces | Médio | 6 h | 1 forma de 20 cm (10 fatias) | `pudim-de-leite` |
| 26 | Cookie | Doces | Fácil | 35 min | 16 cookies | `cookie` |
| 27 | Brownie | Doces | Fácil | 50 min | 12 pedaços | `brownie` |
| 28 | Mousse de maracujá | Doces | Fácil | 4 h 10 min | 6 taças | `mousse-de-maracuja` |
| 29 | Palha italiana | Doces | Fácil | 2 h 30 min | 25 quadradinhos | `palha-italiana` |
| 30 | Rocambole | Doces | Médio | 1 h 30 min | 1 rocambole (10 fatias) | `rocambole` |
| 31 | Pizza caseira | Outros | Fácil | 2 h | 2 pizzas médias | `pizza-caseira` |
| 32 | Biscoito amanteigado | Doces | Fácil | 50 min | 30 biscoitos | `biscoito-amanteigado` |


---

## 1. Pão de leite macio

- **Categoria:** Pães (`paes`)  
- **Nível:** Fácil  
- **Tempo total:** 2 h  
- **Rendimento base:** 8 pães  
- **Ícone:** `icones/pao-de-leite-macio.svg` (Figma: `Receita/Pão de leite macio`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Farinha de trigo | 600 g | sim | Metade farinha integral |
| Leite morno | 300 ml | sim | Bebida vegetal sem açúcar |
| Açúcar | 40 g | sim |  |
| Manteiga em temperatura ambiente | 60 g | sim | Margarina sem sal |
| Ovos | 2 un | sim |  |
| Fermento biológico seco | 7 g | sim |  |
| Sal | 7 g | sim |  |
| Leite em pó | 30 g | sim |  |
| Leite (para pincelar) | 2 colher de sopa | não |  |

**Passos**

1. **Misturar os secos**. Em uma tigela grande, misture a farinha, o açúcar, o leite em pó, o sal e o fermento.
2. **Juntar os líquidos**. Adicione o leite morno e os ovos e misture até formar uma massa grudenta.
3. **Sovar** _(timer: 10 min)_. Acrescente a manteiga aos poucos e sove até a massa ficar lisa e soltar das mãos.
4. **Primeira fermentação** _(timer: 50 min)_. Cubra a tigela com um pano e deixe a massa dobrar de volume em lugar morno.
5. **Modelar**. Divida a massa em 8 porções, faça bolinhas e disponha na assadeira com espaço entre elas.
6. **Segunda fermentação** _(timer: 30 min)_. Cubra e deixe os pães crescerem até quase encostarem uns nos outros.
7. **Assar** _(timer: 25 min)_. Pincele com leite e asse em forno preaquecido a 180 °C até dourar.

---

## 2. Pão francês

- **Categoria:** Pães (`paes`)  
- **Nível:** Médio  
- **Tempo total:** 4 h  
- **Rendimento base:** 8 pães  
- **Ícone:** `icones/pao-frances.svg` (Figma: `Receita/Pão francês`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Farinha de trigo | 500 g | sim |  |
| Água morna | 300 ml | sim |  |
| Fermento biológico seco | 5 g | sim |  |
| Sal | 10 g | sim |  |
| Açúcar | 1 colher de sopa | sim |  |
| Gordura vegetal ou banha | 1 colher de sopa | sim | Manteiga |

**Passos**

1. **Misturar**. Dissolva o fermento e o açúcar na água. Junte a farinha e o sal e misture até não restar farinha seca.
2. **Sovar** _(timer: 12 min)_. Sove a massa até ficar lisa e elástica, juntando a gordura no final.
3. **Descanso** _(timer: 20 min)_. Cubra a massa e deixe descansar.
4. **Modelar**. Divida em 8 partes, abra cada uma em oval, dobre e enrole formando pãezinhos com pontas finas.
5. **Fermentar** _(timer: 60 min)_. Disponha na assadeira, cubra e deixe crescer até dobrar de tamanho.
6. **Cortar e assar** _(timer: 25 min)_. Faça um corte no meio de cada pão com uma lâmina, coloque uma forma com água quente no forno e asse a 220 °C.

---

## 3. Pão de queijo

- **Categoria:** Pães (`paes`)  
- **Nível:** Fácil  
- **Tempo total:** 1 h  
- **Rendimento base:** 25 bolinhas  
- **Ícone:** `icones/pao-de-queijo.svg` (Figma: `Receita/Pão de queijo`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Polvilho azedo | 500 g | sim | Metade polvilho doce |
| Leite | 240 ml | sim |  |
| Óleo | 120 ml | sim |  |
| Sal | 1 colher de chá | sim |  |
| Ovos | 2 un | sim |  |
| Queijo minas meia cura ralado | 250 g | sim | Parmesão ralado |

**Passos**

1. **Escaldar o polvilho**. Ferva o leite com o óleo e o sal e despeje sobre o polvilho, misturando com uma colher.
2. **Esfriar** _(timer: 10 min)_. Deixe a massa amornar até conseguir mexer com as mãos.
3. **Incorporar**. Junte os ovos, um de cada vez, e o queijo, sovando até a massa ficar lisa.
4. **Modelar**. Faça bolinhas do tamanho de uma noz e disponha na assadeira.
5. **Assar** _(timer: 25 min)_. Asse em forno preaquecido a 200 °C até dourar e crescer.

---

## 4. Pão integral

- **Categoria:** Pães (`paes`)  
- **Nível:** Médio  
- **Tempo total:** 3 h  
- **Rendimento base:** 1 pão (forma média)  
- **Ícone:** `icones/pao-integral.svg` (Figma: `Receita/Pão integral`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Farinha de trigo integral | 300 g | sim |  |
| Farinha de trigo | 200 g | sim |  |
| Água morna | 350 ml | sim |  |
| Mel | 2 colher de sopa | sim | Açúcar mascavo |
| Azeite | 2 colher de sopa | sim |  |
| Fermento biológico seco | 7 g | sim |  |
| Sal | 10 g | sim |  |

**Passos**

1. **Misturar**. Dissolva o fermento e o mel na água. Junte as farinhas, o sal e o azeite e misture bem.
2. **Sovar** _(timer: 10 min)_. Sove até a massa ficar macia. Ela será mais úmida que a de pão branco.
3. **Primeira fermentação** _(timer: 60 min)_. Cubra e deixe dobrar de volume.
4. **Modelar**. Desgase a massa, modele um pão e coloque na forma untada.
5. **Segunda fermentação** _(timer: 40 min)_. Deixe crescer até passar 2 cm da borda da forma.
6. **Assar** _(timer: 35 min)_. Asse em forno preaquecido a 190 °C até dourar e soar oco ao bater embaixo.

---

## 5. Pão de fermentação natural

- **Categoria:** Pães (`paes`)  
- **Nível:** Difícil  
- **Tempo total:** 19 h  
- **Rendimento base:** 1 pão  
- **Ícone:** `icones/pao-de-fermentacao-natural.svg` (Figma: `Receita/Pão de fermentação natural`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Farinha de trigo | 500 g | sim |  |
| Água | 350 ml | sim |  |
| Fermento natural ativo (levain) | 100 g | sim |  |
| Sal | 10 g | sim |  |

**Passos**

1. **Autólise** _(timer: 30 min)_. Misture a farinha e a água, sem o sal e sem o levain, e deixe descansar.
2. **Incorporar**. Junte o levain e o sal e misture com as mãos úmidas até ficar homogêneo.
3. **Dobras** _(timer: 120 min)_. Faça uma dobra a cada 30 minutos, quatro vezes no total, puxando e dobrando a massa sobre si mesma.
4. **Fermentação em bloco** _(timer: 180 min)_. Deixe a massa descansar coberta até crescer cerca de 50%.
5. **Modelar**. Modele um pão redondo, apertando a superfície, e coloque no cesto enfarinhado.
6. **Geladeira** _(timer: 720 min)_. Cubra e leve à geladeira para fermentar durante a noite.
7. **Assar tampado** _(timer: 30 min)_. Asse em panela de ferro pré-aquecida e tampada a 250 °C.
8. **Assar destampado** _(timer: 15 min)_. Retire a tampa, baixe para 220 °C e asse até a crosta ficar bem dourada.

---

## 6. Focaccia

- **Categoria:** Pães (`paes`)  
- **Nível:** Fácil  
- **Tempo total:** 3 h  
- **Rendimento base:** 1 forma retangular (12 pedaços)  
- **Ícone:** `icones/focaccia.svg` (Figma: `Receita/Focaccia`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Farinha de trigo | 500 g | sim |  |
| Água morna | 400 ml | sim |  |
| Azeite | 80 ml | sim |  |
| Fermento biológico seco | 5 g | sim |  |
| Sal | 10 g | sim |  |
| Alecrim fresco | 2 colher de sopa | não | Orégano seco |
| Sal grosso | 1 colher de chá | não |  |

**Passos**

1. **Misturar**. Misture a farinha, o fermento, o sal, a água e metade do azeite até formar uma massa bem úmida.
2. **Descanso e dobras** _(timer: 90 min)_. Deixe a massa descansar coberta, dobrando-a duas vezes nesse tempo.
3. **Untar a forma**. Cubra a forma com azeite e espalhe a massa com as pontas dos dedos até as bordas.
4. **Fermentar** _(timer: 40 min)_. Deixe a massa crescer na forma até ficar fofa e cheia de bolhas.
5. **Decorar**. Faça covinhas com os dedos, regue com o azeite restante e espalhe o alecrim e o sal grosso.
6. **Assar** _(timer: 25 min)_. Asse em forno preaquecido a 220 °C até a borda ficar dourada.

---

## 7. Pão de batata

- **Categoria:** Pães (`paes`)  
- **Nível:** Fácil  
- **Tempo total:** 2 h 30 min  
- **Rendimento base:** 10 pães  
- **Ícone:** `icones/pao-de-batata.svg` (Figma: `Receita/Pão de batata`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Batata cozida e amassada | 250 g | sim |  |
| Farinha de trigo | 500 g | sim |  |
| Leite morno | 150 ml | sim |  |
| Manteiga | 50 g | sim |  |
| Açúcar | 40 g | sim |  |
| Ovo | 1 un | sim |  |
| Fermento biológico seco | 10 g | sim |  |
| Sal | 10 g | sim |  |
| Gema (para pincelar) | 1 un | não |  |

**Passos**

1. **Misturar**. Misture a batata amassada, o leite, o ovo, o açúcar e o fermento.
2. **Formar a massa** _(timer: 10 min)_. Junte a farinha e o sal, depois a manteiga, e sove até a massa ficar lisa.
3. **Primeira fermentação** _(timer: 60 min)_. Cubra e deixe a massa dobrar de volume.
4. **Modelar**. Divida em 10 porções, faça bolinhas e coloque na assadeira.
5. **Segunda fermentação** _(timer: 30 min)_. Cubra e deixe crescer novamente.
6. **Assar** _(timer: 25 min)_. Pincele com gema e asse a 180 °C até dourar.

---

## 8. Broa de milho

- **Categoria:** Pães (`paes`)  
- **Nível:** Fácil  
- **Tempo total:** 1 h  
- **Rendimento base:** 12 broas  
- **Ícone:** `icones/broa-de-milho.svg` (Figma: `Receita/Broa de milho`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Fubá | 250 g | sim |  |
| Farinha de trigo | 200 g | sim |  |
| Açúcar | 100 g | sim |  |
| Manteiga derretida | 80 g | sim | Óleo |
| Leite | 250 ml | sim |  |
| Ovos | 2 un | sim |  |
| Erva-doce | 1 colher de sopa | sim |  |
| Fermento químico | 1 colher de sopa | sim |  |

**Passos**

1. **Misturar os secos**. Misture o fubá, a farinha, o açúcar, a erva-doce e o fermento.
2. **Juntar os líquidos**. Adicione o leite, os ovos e a manteiga e mexa até ficar homogêneo.
3. **Modelar**. Com as mãos untadas, faça bolinhas achatadas e disponha na assadeira.
4. **Assar** _(timer: 30 min)_. Asse em forno preaquecido a 180 °C até dourar.

---

## 9. Rosca doce

- **Categoria:** Pães (`paes`)  
- **Nível:** Médio  
- **Tempo total:** 3 h  
- **Rendimento base:** 1 rosca grande  
- **Ícone:** `icones/rosca-doce.svg` (Figma: `Receita/Rosca doce`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Farinha de trigo | 500 g | sim |  |
| Leite morno | 200 ml | sim |  |
| Açúcar | 100 g | sim |  |
| Manteiga | 80 g | sim |  |
| Ovos | 2 un | sim |  |
| Fermento biológico seco | 10 g | sim |  |
| Sal | 1 colher de chá | sim |  |
| Açúcar de confeiteiro (glacê) | 120 g | sim |  |
| Leite (glacê) | 2 colher de sopa | sim |  |
| Ovo (para pincelar) | 1 un | não |  |

**Passos**

1. **Misturar**. Misture a farinha, o açúcar, o fermento e o sal. Junte o leite e os ovos.
2. **Sovar** _(timer: 12 min)_. Acrescente a manteiga aos poucos e sove até a massa ficar lisa e macia.
3. **Primeira fermentação** _(timer: 60 min)_. Cubra e deixe a massa dobrar de volume.
4. **Modelar**. Abra a massa em um retângulo, enrole como um rocambole, una as pontas formando um anel e coloque na assadeira.
5. **Segunda fermentação** _(timer: 40 min)_. Cubra e deixe crescer até ficar fofa.
6. **Assar** _(timer: 30 min)_. Pincele com ovo e asse a 180 °C até dourar.
7. **Glacê**. Misture o açúcar de confeiteiro com o leite e espalhe sobre a rosca morna.

---

## 10. Pão de hambúrguer

- **Categoria:** Pães (`paes`)  
- **Nível:** Fácil  
- **Tempo total:** 2 h 40 min  
- **Rendimento base:** 8 pães  
- **Ícone:** `icones/pao-de-hamburguer.svg` (Figma: `Receita/Pão de hambúrguer`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Farinha de trigo | 500 g | sim |  |
| Leite morno | 250 ml | sim |  |
| Açúcar | 40 g | sim |  |
| Manteiga | 50 g | sim |  |
| Ovo | 1 un | sim |  |
| Fermento biológico seco | 10 g | sim |  |
| Sal | 8 g | sim |  |
| Gergelim | 2 colher de sopa | não |  |
| Ovo (para pincelar) | 1 un | não |  |

**Passos**

1. **Misturar**. Misture a farinha, o açúcar, o sal e o fermento. Junte o leite e o ovo.
2. **Sovar** _(timer: 10 min)_. Adicione a manteiga e sove até a massa ficar lisa e elástica.
3. **Primeira fermentação** _(timer: 60 min)_. Cubra e deixe dobrar de volume.
4. **Modelar**. Divida em 8 bolinhas, achate levemente e coloque na assadeira.
5. **Segunda fermentação** _(timer: 40 min)_. Cubra e deixe crescer.
6. **Assar** _(timer: 18 min)_. Pincele com ovo batido, polvilhe o gergelim e asse a 180 °C até dourar.

---

## 11. Bolo de cenoura

- **Categoria:** Bolos (`bolos`)  
- **Nível:** Fácil  
- **Tempo total:** 1 h  
- **Rendimento base:** 1 forma média (12 fatias)  
- **Ícone:** `icones/bolo-de-cenoura.svg` (Figma: `Receita/Bolo de cenoura`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Cenoura média em rodelas | 3 un | sim |  |
| Ovos | 3 un | sim |  |
| Óleo | 200 ml | sim |  |
| Açúcar | 300 g | sim |  |
| Farinha de trigo | 280 g | sim |  |
| Fermento químico | 1 colher de sopa | sim |  |
| Açúcar (cobertura) | 100 g | sim |  |
| Chocolate em pó (cobertura) | 3 colher de sopa | sim |  |
| Leite (cobertura) | 100 ml | sim |  |
| Manteiga (cobertura) | 1 colher de sopa | sim |  |

**Passos**

1. **Bater a base**. No liquidificador, bata a cenoura, os ovos e o óleo até ficar liso.
2. **Misturar**. Despeje em uma tigela, junte o açúcar e a farinha e mexa até incorporar. Por último, o fermento.
3. **Assar** _(timer: 40 min)_. Coloque em forma untada e enfarinhada e asse a 180 °C. O palito deve sair limpo.
4. **Cobertura** _(timer: 8 min)_. Leve ao fogo baixo o açúcar, o chocolate, o leite e a manteiga, mexendo até engrossar.
5. **Finalizar**. Despeje a cobertura sobre o bolo ainda morno.

---

## 12. Bolo de fubá

- **Categoria:** Bolos (`bolos`)  
- **Nível:** Fácil  
- **Tempo total:** 1 h  
- **Rendimento base:** 1 forma média (12 fatias)  
- **Ícone:** `icones/bolo-de-fuba.svg` (Figma: `Receita/Bolo de fubá`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Fubá | 140 g | sim |  |
| Farinha de trigo | 130 g | sim |  |
| Açúcar | 200 g | sim |  |
| Leite | 240 ml | sim |  |
| Óleo | 120 ml | sim |  |
| Ovos | 3 un | sim |  |
| Erva-doce | 1 colher de chá | sim |  |
| Fermento químico | 1 colher de sopa | sim |  |

**Passos**

1. **Bater**. No liquidificador, bata o leite, o óleo, os ovos e o açúcar.
2. **Misturar**. Despeje sobre o fubá e a farinha, junte a erva-doce e mexa. Por último, o fermento.
3. **Assar** _(timer: 40 min)_. Coloque em forma untada e asse a 180 °C até dourar.

---

## 13. Bolo de chocolate

- **Categoria:** Bolos (`bolos`)  
- **Nível:** Fácil  
- **Tempo total:** 1 h 10 min  
- **Rendimento base:** 1 forma média (12 fatias)  
- **Ícone:** `icones/bolo-de-chocolate.svg` (Figma: `Receita/Bolo de chocolate`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Farinha de trigo | 280 g | sim |  |
| Açúcar | 300 g | sim |  |
| Chocolate em pó | 80 g | sim |  |
| Ovos | 3 un | sim |  |
| Óleo | 120 ml | sim |  |
| Leite morno | 240 ml | sim |  |
| Fermento químico | 1 colher de sopa | sim |  |
| Chocolate meio amargo (cobertura) | 200 g | sim |  |
| Creme de leite (cobertura) | 200 g | sim |  |

**Passos**

1. **Misturar os secos**. Misture a farinha, o açúcar e o chocolate em pó.
2. **Juntar os líquidos**. Adicione os ovos, o óleo e o leite e mexa até ficar homogêneo. Junte o fermento.
3. **Assar** _(timer: 40 min)_. Coloque em forma untada e asse a 180 °C. O palito deve sair limpo.
4. **Ganache** _(timer: 10 min)_. Derreta o chocolate com o creme de leite em banho-maria, mexendo até ficar liso.
5. **Finalizar**. Cubra o bolo morno com a ganache.

---

## 14. Bolo de laranja

- **Categoria:** Bolos (`bolos`)  
- **Nível:** Fácil  
- **Tempo total:** 1 h  
- **Rendimento base:** 1 forma média (12 fatias)  
- **Ícone:** `icones/bolo-de-laranja.svg` (Figma: `Receita/Bolo de laranja`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Laranja com casca, sem sementes | 1 un | sim |  |
| Ovos | 3 un | sim |  |
| Óleo | 120 ml | sim |  |
| Açúcar | 300 g | sim |  |
| Farinha de trigo | 300 g | sim |  |
| Fermento químico | 1 colher de sopa | sim |  |

**Passos**

1. **Bater**. No liquidificador, bata a laranja cortada em pedaços, os ovos, o óleo e o açúcar.
2. **Misturar**. Despeje sobre a farinha, mexa até incorporar e junte o fermento.
3. **Assar** _(timer: 40 min)_. Coloque em forma untada e asse a 180 °C até dourar.

---

## 15. Bolo de banana

- **Categoria:** Bolos (`bolos`)  
- **Nível:** Fácil  
- **Tempo total:** 1 h  
- **Rendimento base:** 1 forma média (12 fatias)  
- **Ícone:** `icones/bolo-de-banana.svg` (Figma: `Receita/Bolo de banana`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Bananas maduras | 4 un | sim |  |
| Ovos | 3 un | sim |  |
| Açúcar mascavo | 150 g | sim | Açúcar refinado |
| Óleo | 100 ml | sim |  |
| Farinha de trigo | 250 g | sim |  |
| Canela em pó | 1 colher de sopa | sim |  |
| Fermento químico | 1 colher de sopa | sim |  |

**Passos**

1. **Bater**. Bata as bananas, os ovos, o açúcar e o óleo até ficar liso.
2. **Misturar**. Junte a farinha e a canela e mexa. Por último, o fermento.
3. **Assar** _(timer: 40 min)_. Coloque em forma untada e asse a 180 °C até dourar.

---

## 16. Bolo de limão

- **Categoria:** Bolos (`bolos`)  
- **Nível:** Fácil  
- **Tempo total:** 1 h 5 min  
- **Rendimento base:** 1 forma média (12 fatias)  
- **Ícone:** `icones/bolo-de-limao.svg` (Figma: `Receita/Bolo de limão`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Manteiga em temperatura ambiente | 100 g | sim |  |
| Açúcar | 250 g | sim |  |
| Ovos | 3 un | sim |  |
| Suco de limão | 80 ml | sim |  |
| Raspas de limão | 2 un | sim |  |
| Leite | 200 ml | sim |  |
| Farinha de trigo | 280 g | sim |  |
| Fermento químico | 1 colher de sopa | sim |  |
| Açúcar de confeiteiro (glacê) | 150 g | sim |  |
| Suco de limão (glacê) | 3 colher de sopa | sim |  |

**Passos**

1. **Bater a manteiga**. Bata a manteiga com o açúcar até ficar cremosa. Junte os ovos, um a um.
2. **Misturar**. Alterne a farinha com o leite, junte o suco e as raspas de limão. Por último, o fermento.
3. **Assar** _(timer: 40 min)_. Coloque em forma untada e asse a 180 °C. O palito deve sair limpo.
4. **Glacê**. Misture o açúcar de confeiteiro com o suco de limão e cubra o bolo frio.

---

## 17. Bolo formigueiro

- **Categoria:** Bolos (`bolos`)  
- **Nível:** Fácil  
- **Tempo total:** 1 h  
- **Rendimento base:** 1 forma média (12 fatias)  
- **Ícone:** `icones/bolo-formigueiro.svg` (Figma: `Receita/Bolo formigueiro`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Ovos | 3 un | sim |  |
| Açúcar | 250 g | sim |  |
| Óleo | 100 ml | sim |  |
| Leite | 240 ml | sim |  |
| Farinha de trigo | 300 g | sim |  |
| Fermento químico | 1 colher de sopa | sim |  |
| Granulado de chocolate | 80 g | sim |  |

**Passos**

1. **Bater**. No liquidificador, bata os ovos, o açúcar, o óleo e o leite.
2. **Misturar**. Despeje sobre a farinha, mexa e junte o fermento.
3. **Incorporar o granulado**. Misture o granulado de chocolate delicadamente, para não derreter.
4. **Assar** _(timer: 40 min)_. Coloque em forma untada e asse a 180 °C até dourar.

---

## 18. Cupcake

- **Categoria:** Bolos (`bolos`)  
- **Nível:** Fácil  
- **Tempo total:** 55 min  
- **Rendimento base:** 12 cupcakes  
- **Ícone:** `icones/cupcake.svg` (Figma: `Receita/Cupcake`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Farinha de trigo | 200 g | sim |  |
| Açúcar | 150 g | sim |  |
| Manteiga | 100 g | sim |  |
| Ovos | 2 un | sim |  |
| Leite | 120 ml | sim |  |
| Fermento químico | 1 colher de sopa | sim |  |
| Essência de baunilha | 1 colher de chá | sim |  |
| Manteiga (cobertura) | 150 g | sim |  |
| Açúcar de confeiteiro (cobertura) | 250 g | sim |  |
| Leite (cobertura) | 2 colher de sopa | sim |  |

**Passos**

1. **Bater a manteiga**. Bata a manteiga com o açúcar até ficar clara. Junte os ovos e a baunilha.
2. **Misturar**. Alterne a farinha com o leite e finalize com o fermento.
3. **Assar** _(timer: 22 min)_. Distribua nas forminhas até dois terços e asse a 180 °C.
4. **Esfriar** _(timer: 20 min)_. Deixe os cupcakes esfriarem completamente antes de cobrir.
5. **Cobertura**. Bata a manteiga com o açúcar de confeiteiro e o leite até ficar leve, e decore com um bico de confeitar.

---

## 19. Torta de limão

- **Categoria:** Tortas (`tortas`)  
- **Nível:** Médio  
- **Tempo total:** 4 h  
- **Rendimento base:** 1 forma de torta (8 fatias)  
- **Ícone:** `icones/torta-de-limao.svg` (Figma: `Receita/Torta de limão`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Biscoito maisena triturado | 200 g | sim |  |
| Manteiga derretida | 100 g | sim |  |
| Leite condensado | 395 g | sim |  |
| Creme de leite | 200 g | sim |  |
| Suco de limão | 120 ml | sim |  |
| Raspas de limão | 1 colher de sopa | não |  |

**Passos**

1. **Base**. Misture o biscoito com a manteiga e pressione no fundo e nas laterais da forma.
2. **Assar a base** _(timer: 10 min)_. Asse a 180 °C só até firmar e deixe esfriar.
3. **Recheio**. Misture o leite condensado e o creme de leite, depois o suco de limão, até engrossar.
4. **Montar**. Despeje o recheio sobre a base e alise.
5. **Gelar** _(timer: 180 min)_. Leve à geladeira até firmar e finalize com as raspas de limão.

---

## 20. Torta de maçã

- **Categoria:** Tortas (`tortas`)  
- **Nível:** Médio  
- **Tempo total:** 1 h 30 min  
- **Rendimento base:** 1 forma média (8 fatias)  
- **Ícone:** `icones/torta-de-maca.svg` (Figma: `Receita/Torta de maçã`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Farinha de trigo | 250 g | sim |  |
| Manteiga gelada | 125 g | sim |  |
| Açúcar (massa) | 50 g | sim |  |
| Gema | 1 un | sim |  |
| Água gelada | 3 colher de sopa | sim |  |
| Maçãs em fatias | 4 un | sim |  |
| Açúcar (recheio) | 80 g | sim |  |
| Canela em pó | 1 colher de chá | sim |  |
| Suco de limão | 1 colher de sopa | sim |  |
| Manteiga (recheio) | 20 g | sim |  |
| Gema (para pincelar) | 1 un | não |  |

**Passos**

1. **Massa**. Misture a farinha, o açúcar e a manteiga com as pontas dos dedos até formar uma farofa. Junte a gema e a água.
2. **Descansar** _(timer: 30 min)_. Faça um disco, embrulhe e leve à geladeira.
3. **Recheio** _(timer: 10 min)_. Cozinhe as maçãs com o açúcar, a canela, o limão e a manteiga até ficarem macias.
4. **Montar**. Forre a forma com a massa, coloque o recheio frio e cubra com tiras de massa.
5. **Assar** _(timer: 35 min)_. Pincele com gema e asse a 180 °C até dourar.

---

## 21. Quiche de queijo

- **Categoria:** Tortas (`tortas`)  
- **Nível:** Médio  
- **Tempo total:** 1 h 15 min  
- **Rendimento base:** 1 forma de 24 cm (8 fatias)  
- **Ícone:** `icones/quiche-de-queijo.svg` (Figma: `Receita/Quiche de queijo`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Farinha de trigo | 200 g | sim |  |
| Manteiga gelada | 100 g | sim |  |
| Ovo (massa) | 1 un | sim |  |
| Sal (massa) | 0,5 colher de chá | sim |  |
| Ovos (recheio) | 3 un | sim |  |
| Creme de leite | 200 g | sim |  |
| Leite | 100 ml | sim |  |
| Queijo gruyère ou muçarela ralado | 200 g | sim | Queijo prato |
| Noz-moscada | 1 pitada | não |  |
| Sal (recheio) | 0,5 colher de chá | sim |  |

**Passos**

1. **Massa**. Misture a farinha, a manteiga e o sal até formar uma farofa. Junte o ovo e una a massa.
2. **Descansar** _(timer: 20 min)_. Embrulhe a massa e leve à geladeira.
3. **Forrar e pré-assar** _(timer: 15 min)_. Forre a forma com a massa, fure com um garfo e asse a 180 °C.
4. **Recheio**. Misture os ovos, o creme de leite, o leite, a noz-moscada e o sal.
5. **Montar**. Espalhe o queijo sobre a massa e cubra com o recheio.
6. **Assar** _(timer: 30 min)_. Asse a 180 °C até firmar e dourar.

---

## 22. Torta de frango

- **Categoria:** Tortas (`tortas`)  
- **Nível:** Fácil  
- **Tempo total:** 1 h 40 min  
- **Rendimento base:** 1 forma média (8 fatias)  
- **Ícone:** `icones/torta-de-frango.svg` (Figma: `Receita/Torta de frango`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Leite | 240 ml | sim |  |
| Óleo | 120 ml | sim |  |
| Ovos | 3 un | sim |  |
| Farinha de trigo | 300 g | sim |  |
| Sal (massa) | 1 colher de chá | sim |  |
| Fermento químico | 1 colher de sopa | sim |  |
| Frango cozido e desfiado | 400 g | sim |  |
| Cebola picada | 1 un | sim |  |
| Requeijão cremoso | 200 g | sim |  |
| Milho verde | 100 g | sim |  |
| Sal (recheio) | 0,5 colher de chá | sim |  |
| Pimenta-do-reino | 1 pitada | não |  |
| Salsinha picada | 2 colher de sopa | sim |  |

**Passos**

1. **Massa**. No liquidificador, bata o leite, o óleo, os ovos e o sal. Junte a farinha e, por último, o fermento.
2. **Refogar** _(timer: 10 min)_. Refogue a cebola, junte o frango e o milho e tempere com o sal, a pimenta-do-reino e a salsinha. Misture o requeijão e deixe esfriar.
3. **Montar**. Coloque metade da massa em forma untada, espalhe o recheio e cubra com o restante.
4. **Assar** _(timer: 45 min)_. Asse a 180 °C até dourar.

---

## 23. Brigadeiro

- **Categoria:** Doces (`doces`)  
- **Nível:** Fácil  
- **Tempo total:** 45 min  
- **Rendimento base:** 30 brigadeiros  
- **Ícone:** `icones/brigadeiro.svg` (Figma: `Receita/Brigadeiro`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Leite condensado | 395 g | sim |  |
| Chocolate em pó | 30 g | sim |  |
| Manteiga | 1 colher de sopa | sim |  |
| Granulado de chocolate | 100 g | sim |  |

**Passos**

1. **Cozinhar** _(timer: 12 min)_. Em panela de fundo grosso, misture o leite condensado, o chocolate e a manteiga. Mexa sem parar em fogo baixo até a massa soltar do fundo.
2. **Esfriar** _(timer: 30 min)_. Passe para um prato untado e deixe esfriar.
3. **Enrolar**. Com as mãos untadas, enrole bolinhas e passe no granulado.

---

## 24. Beijinho

- **Categoria:** Doces (`doces`)  
- **Nível:** Fácil  
- **Tempo total:** 45 min  
- **Rendimento base:** 30 beijinhos  
- **Ícone:** `icones/beijinho.svg` (Figma: `Receita/Beijinho`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Leite condensado | 395 g | sim |  |
| Coco ralado | 100 g | sim |  |
| Manteiga | 1 colher de sopa | sim |  |
| Coco ralado (para enrolar) | 60 g | sim |  |
| Cravo-da-índia | 30 un | sim |  |

**Passos**

1. **Cozinhar** _(timer: 10 min)_. Misture o leite condensado, o coco e a manteiga e mexa em fogo baixo até soltar do fundo da panela.
2. **Esfriar** _(timer: 30 min)_. Passe para um prato untado e deixe esfriar.
3. **Enrolar**. Faça bolinhas, passe no coco ralado e finalize com um cravo.

---

## 25. Pudim de leite

- **Categoria:** Doces (`doces`)  
- **Nível:** Médio  
- **Tempo total:** 6 h  
- **Rendimento base:** 1 forma de 20 cm (10 fatias)  
- **Ícone:** `icones/pudim-de-leite.svg` (Figma: `Receita/Pudim de leite`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Leite condensado | 395 g | sim |  |
| Leite | 395 ml | sim |  |
| Ovos | 3 un | sim |  |
| Açúcar (calda) | 150 g | sim |  |
| Água (calda) | 50 ml | sim |  |

**Passos**

1. **Calda** _(timer: 8 min)_. Derreta o açúcar com a água em fogo médio, sem mexer, até virar um caramelo dourado. Espalhe na forma.
2. **Bater**. No liquidificador, bata o leite condensado, o leite e os ovos por pouco tempo.
3. **Banho-maria** _(timer: 60 min)_. Coloque a mistura na forma, cubra com papel-alumínio e asse em banho-maria a 180 °C.
4. **Gelar** _(timer: 240 min)_. Deixe esfriar e leve à geladeira antes de desenformar.

---

## 26. Cookie

- **Categoria:** Doces (`doces`)  
- **Nível:** Fácil  
- **Tempo total:** 35 min  
- **Rendimento base:** 16 cookies  
- **Ícone:** `icones/cookie.svg` (Figma: `Receita/Cookie`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Manteiga em temperatura ambiente | 120 g | sim |  |
| Açúcar mascavo | 100 g | sim |  |
| Açúcar | 50 g | sim |  |
| Ovo | 1 un | sim |  |
| Essência de baunilha | 1 colher de chá | sim |  |
| Farinha de trigo | 250 g | sim |  |
| Bicarbonato de sódio | 1 pitada | não |  |
| Sal | 1 pitada | não |  |
| Gotas de chocolate | 150 g | sim |  |

**Passos**

1. **Cremar**. Bata a manteiga com os dois açúcares até ficar clara. Junte o ovo e a baunilha.
2. **Misturar**. Junte a farinha, o bicarbonato e o sal e, por último, as gotas de chocolate.
3. **Modelar**. Faça bolas de massa e disponha na assadeira com espaço entre elas.
4. **Assar** _(timer: 12 min)_. Asse a 180 °C até as bordas dourarem e o centro ficar macio.

---

## 27. Brownie

- **Categoria:** Doces (`doces`)  
- **Nível:** Fácil  
- **Tempo total:** 50 min  
- **Rendimento base:** 12 pedaços  
- **Ícone:** `icones/brownie.svg` (Figma: `Receita/Brownie`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Chocolate meio amargo | 200 g | sim |  |
| Manteiga | 150 g | sim |  |
| Açúcar | 200 g | sim |  |
| Ovos | 3 un | sim |  |
| Farinha de trigo | 80 g | sim |  |
| Cacau em pó | 30 g | sim |  |
| Sal | 1 pitada | não |  |

**Passos**

1. **Derreter**. Derreta o chocolate com a manteiga em banho-maria e deixe amornar.
2. **Misturar**. Misture o açúcar e os ovos, junte o chocolate derretido e depois a farinha, o cacau e o sal.
3. **Assar** _(timer: 25 min)_. Despeje em forma quadrada forrada e asse a 180 °C. O centro deve ficar úmido.
4. **Esfriar** _(timer: 20 min)_. Deixe esfriar antes de cortar.

---

## 28. Mousse de maracujá

- **Categoria:** Doces (`doces`)  
- **Nível:** Fácil  
- **Tempo total:** 4 h 10 min  
- **Rendimento base:** 6 taças  
- **Ícone:** `icones/mousse-de-maracuja.svg` (Figma: `Receita/Mousse de maracujá`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Leite condensado | 395 g | sim |  |
| Creme de leite | 200 g | sim |  |
| Polpa de maracujá | 200 ml | sim | Suco concentrado de maracujá |
| Maracujá (para decorar) | 1 un | não |  |

**Passos**

1. **Bater**. No liquidificador, bata o leite condensado, o creme de leite e a polpa de maracujá até ficar cremoso.
2. **Servir em taças**. Distribua em 6 taças.
3. **Gelar** _(timer: 240 min)_. Leve à geladeira até firmar. Decore com as sementes do maracujá.

---

## 29. Palha italiana

- **Categoria:** Doces (`doces`)  
- **Nível:** Fácil  
- **Tempo total:** 2 h 30 min  
- **Rendimento base:** 25 quadradinhos  
- **Ícone:** `icones/palha-italiana.svg` (Figma: `Receita/Palha italiana`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Leite condensado | 395 g | sim |  |
| Chocolate em pó | 2 colher de sopa | sim |  |
| Manteiga | 1 colher de sopa | sim |  |
| Biscoito maisena triturado | 200 g | sim |  |
| Açúcar de confeiteiro | 2 colher de sopa | não |  |

**Passos**

1. **Cozinhar** _(timer: 10 min)_. Cozinhe o leite condensado, o chocolate e a manteiga, mexendo até soltar do fundo da panela.
2. **Misturar**. Junte o biscoito triturado e misture bem.
3. **Moldar**. Espalhe em uma forma untada ou forrada e alise com as costas de uma colher.
4. **Gelar** _(timer: 120 min)_. Leve à geladeira até firmar, corte em quadradinhos e polvilhe o açúcar de confeiteiro.

---

## 30. Rocambole

- **Categoria:** Doces (`doces`)  
- **Nível:** Médio  
- **Tempo total:** 1 h 30 min  
- **Rendimento base:** 1 rocambole (10 fatias)  
- **Ícone:** `icones/rocambole.svg` (Figma: `Receita/Rocambole`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Ovos | 4 un | sim |  |
| Açúcar | 100 g | sim |  |
| Farinha de trigo | 100 g | sim |  |
| Fermento químico | 1 colher de chá | sim |  |
| Doce de leite | 300 g | sim |  |
| Açúcar para polvilhar | 3 colher de sopa | não |  |

**Passos**

1. **Bater os ovos**. Bata as claras em neve, junte as gemas e o açúcar e bata até ficar fofo.
2. **Misturar**. Incorpore a farinha e o fermento delicadamente, sem bater.
3. **Assar** _(timer: 12 min)_. Espalhe em assadeira forrada e asse a 200 °C até dourar levemente.
4. **Enrolar** _(timer: 20 min)_. Desenforme sobre um pano polvilhado com açúcar, enrole ainda quente e deixe esfriar.
5. **Rechear**. Desenrole, espalhe o doce de leite e enrole novamente.

---

## 31. Pizza caseira

- **Categoria:** Outros (`outros`)  
- **Nível:** Fácil  
- **Tempo total:** 2 h  
- **Rendimento base:** 2 pizzas médias  
- **Ícone:** `icones/pizza-caseira.svg` (Figma: `Receita/Pizza caseira`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Farinha de trigo | 500 g | sim |  |
| Água morna | 300 ml | sim |  |
| Fermento biológico seco | 7 g | sim |  |
| Azeite | 2 colher de sopa | sim |  |
| Sal | 10 g | sim |  |
| Açúcar | 1 colher de chá | sim |  |
| Molho de tomate | 200 ml | sim |  |
| Muçarela fatiada | 300 g | sim |  |
| Orégano | 1 colher de sopa | não |  |

**Passos**

1. **Misturar**. Dissolva o fermento e o açúcar na água. Junte a farinha, o sal e o azeite e misture.
2. **Sovar** _(timer: 8 min)_. Sove até a massa ficar lisa e macia.
3. **Fermentar** _(timer: 60 min)_. Cubra e deixe a massa dobrar de volume.
4. **Abrir**. Divida em 2 partes e abra cada uma em um disco fino.
5. **Montar**. Espalhe o molho, cubra com a muçarela e polvilhe o orégano.
6. **Assar** _(timer: 15 min)_. Asse em forno bem quente, a 240 °C, até as bordas dourarem.

---

## 32. Biscoito amanteigado

- **Categoria:** Doces (`doces`)  
- **Nível:** Fácil  
- **Tempo total:** 50 min  
- **Rendimento base:** 30 biscoitos  
- **Ícone:** `icones/biscoito-amanteigado.svg` (Figma: `Receita/Biscoito amanteigado`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Manteiga gelada | 200 g | sim |  |
| Açúcar de confeiteiro | 100 g | sim |  |
| Gemas | 2 un | sim |  |
| Farinha de trigo | 300 g | sim |  |
| Essência de baunilha | 1 colher de chá | sim |  |
| Sal | 1 pitada | não |  |

**Passos**

1. **Misturar**. Misture a manteiga com o açúcar, as gemas e a baunilha até ficar homogêneo.
2. **Formar a massa**. Junte a farinha e o sal e una sem sovar demais.
3. **Descansar** _(timer: 30 min)_. Embrulhe a massa e leve à geladeira.
4. **Modelar**. Abra a massa, corte os biscoitos e disponha na assadeira.
5. **Assar** _(timer: 12 min)_. Asse a 180 °C até as bordas ficarem douradas.
