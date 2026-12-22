# Base de dados do catálogo do Miolo (v2)

132 receitas nativas, uma para cada ícone `Receita/...` do Figma (componentes em "Ícones de Receitas (Catálogo)"). Este arquivo e o `catalogo.json` têm o mesmo conteúdo; o JSON é o que o app deve carregar.

## Convenções

- **Categoria:** `paes`, `tortas`, `bolos`, `doces`, `fit`, `primeiros-passos`, `massas`, `salgados`, `sopas`, `outros` (mesmos valores do banco, na ordem da tela). Nomes na tela: Pães, Tortas, Bolos, Doces, Fit, Primeiros passos, Massas, Salgados, Sopas e caldos e Outros.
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
| 31 | Pizza caseira | Salgados | Fácil | 2 h | 2 pizzas médias | `pizza-caseira` |
| 32 | Biscoito amanteigado | Doces | Fácil | 50 min | 30 biscoitos | `biscoito-amanteigado` |
| 33 | Arroz branco soltinho | Primeiros passos | Fácil | 30 min | 4 porções | `arroz-branco` |
| 34 | Feijão de panela de pressão | Primeiros passos | Fácil | 2 h 10 min | 6 porções | `feijao-de-panela` |
| 35 | Ovo cozido no ponto | Primeiros passos | Fácil | 20 min | 4 ovos | `ovo-cozido` |
| 36 | Ovo mexido cremoso | Primeiros passos | Fácil | 10 min | 2 porções | `ovo-mexido` |
| 37 | Omelete simples | Primeiros passos | Fácil | 10 min | 1 omelete | `omelete-simples` |
| 38 | Purê de batata | Primeiros passos | Fácil | 40 min | 4 porções | `pure-de-batata` |
| 39 | Frango grelhado | Primeiros passos | Fácil | 35 min | 2 porções | `frango-grelhado` |
| 40 | Bife acebolado | Primeiros passos | Fácil | 25 min | 2 porções | `bife-acebolado` |
| 41 | Carne moída refogada | Primeiros passos | Fácil | 30 min | 4 porções | `carne-moida-refogada` |
| 42 | Farofa de manteiga | Primeiros passos | Fácil | 15 min | 6 porções | `farofa-de-manteiga` |
| 43 | Legumes assados | Primeiros passos | Fácil | 45 min | 4 porções | `legumes-assados` |
| 44 | Molho de tomate caseiro | Primeiros passos | Fácil | 40 min | 4 porções | `molho-de-tomate-caseiro` |
| 45 | Batata rústica assada | Primeiros passos | Fácil | 55 min | 4 porções | `batata-rustica` |
| 46 | Tapioca simples | Primeiros passos | Fácil | 10 min | 2 tapiocas | `tapioca-simples` |
| 47 | Panqueca de banana e aveia | Fit | Fácil | 15 min | 6 panquecas | `panqueca-de-banana-e-aveia` |
| 48 | Crepioca | Fit | Fácil | 10 min | 1 crepioca | `crepioca` |
| 49 | Overnight oats | Fit | Fácil | 8 h 5 min | 1 pote | `overnight-oats` |
| 50 | Muffin de banana e aveia | Fit | Fácil | 35 min | 10 muffins | `muffin-de-banana-e-aveia` |
| 51 | Cookie de aveia e banana | Fit | Fácil | 25 min | 12 cookies | `cookie-de-aveia-e-banana` |
| 52 | Brownie de feijão-preto | Fit | Fácil | 1 h 10 min | 12 pedaços | `brownie-de-feijao-preto` |
| 53 | Pão de aveia de frigideira | Fit | Fácil | 20 min | 2 pães | `pao-de-aveia-de-frigideira` |
| 54 | Pão de batata-doce | Fit | Médio | 1 h | 8 fatias | `pao-de-batata-doce` |
| 55 | Bolo de caneca de cacau | Fit | Fácil | 8 min | 1 caneca | `bolo-de-caneca-de-cacau` |
| 56 | Barrinha de cereais | Fit | Fácil | 1 h 10 min | 12 barrinhas | `barrinha-de-cereais` |
| 57 | Pudim de chia | Fit | Fácil | 4 h 10 min | 1 taça | `pudim-de-chia` |
| 58 | Mousse de abacate com cacau | Fit | Fácil | 35 min | 2 taças | `mousse-de-abacate-com-cacau` |
| 59 | Hambúrguer de grão-de-bico | Fit | Fácil | 50 min | 6 hambúrgueres | `hamburguer-de-grao-de-bico` |
| 60 | Salada de quinoa com legumes | Fit | Fácil | 35 min | 4 porções | `salada-de-quinoa` |
| 61 | Espaguete alho e óleo | Massas | Fácil | 20 min | 3 porções | `espaguete-alho-e-oleo` |
| 62 | Espaguete ao sugo | Massas | Fácil | 30 min | 4 porções | `espaguete-ao-sugo` |
| 63 | Espaguete à bolonhesa | Massas | Fácil | 1 h 10 min | 4 porções | `espaguete-a-bolonhesa` |
| 64 | Carbonara | Massas | Médio | 30 min | 3 porções | `carbonara` |
| 65 | Fettuccine ao molho branco | Massas | Fácil | 25 min | 3 porções | `fettuccine-ao-molho-branco` |
| 66 | Penne ao pesto | Massas | Fácil | 25 min | 3 porções | `penne-ao-pesto` |
| 67 | Lasanha à bolonhesa | Massas | Médio | 2 h | 8 porções | `lasanha-a-bolonhesa` |
| 68 | Nhoque de batata | Massas | Médio | 1 h 40 min | 4 porções | `nhoque-de-batata` |
| 69 | Massa fresca caseira | Massas | Médio | 1 h 10 min | 4 porções | `massa-fresca-caseira` |
| 70 | Macarrão de forno | Massas | Fácil | 1 h | 6 porções | `macarrao-de-forno` |
| 71 | Panqueca de carne | Massas | Médio | 1 h 10 min | 12 panquecas | `panqueca-de-carne` |
| 72 | Talharim com frango e brócolis | Massas | Fácil | 35 min | 3 porções | `talharim-com-frango-e-brocolis` |
| 73 | Coxinha | Salgados | Médio | 2 h 10 min | 25 coxinhas | `coxinha` |
| 74 | Empada de frango | Salgados | Médio | 1 h 50 min | 12 empadas | `empada-de-frango` |
| 75 | Esfiha aberta de carne | Salgados | Médio | 2 h 30 min | 16 esfihas | `esfiha-de-carne` |
| 76 | Enroladinho de salsicha | Salgados | Fácil | 1 h 40 min | 20 enroladinhos | `enroladinho-de-salsicha` |
| 77 | Croquete de carne | Salgados | Médio | 2 h 30 min | 20 croquetes | `croquete-de-carne` |
| 78 | Kibe assado | Salgados | Fácil | 1 h 25 min | 12 pedaços | `kibe-assado` |
| 79 | Pastel assado de queijo | Salgados | Fácil | 1 h | 12 pastéis | `pastel-assado-de-queijo` |
| 80 | Bolinho de arroz | Salgados | Fácil | 40 min | 20 bolinhos | `bolinho-de-arroz` |
| 81 | Bolinho de bacalhau | Salgados | Médio | 25 h 30 min | 20 bolinhos | `bolinho-de-bacalhau` |
| 82 | Folhado de presunto e queijo | Salgados | Fácil | 45 min | 8 folhados | `folhado-de-presunto-e-queijo` |
| 83 | Calzone de queijo | Salgados | Médio | 2 h 10 min | 4 calzones | `calzone-de-queijo` |
| 84 | Mini pizza de pão sírio | Salgados | Fácil | 20 min | 4 mini pizzas | `mini-pizza-de-pao-sirio` |
| 85 | Caldo verde | Sopas e caldos | Fácil | 50 min | 6 porções | `caldo-verde` |
| 86 | Canja de galinha | Sopas e caldos | Fácil | 1 h | 6 porções | `canja-de-galinha` |
| 87 | Sopa de legumes | Sopas e caldos | Fácil | 45 min | 4 porções | `sopa-de-legumes` |
| 88 | Creme de abóbora | Sopas e caldos | Fácil | 45 min | 4 porções | `creme-de-abobora` |
| 89 | Caldo de feijão | Sopas e caldos | Fácil | 35 min | 4 porções | `caldo-de-feijao` |
| 90 | Sopa de lentilha | Sopas e caldos | Fácil | 1 h | 4 porções | `sopa-de-lentilha` |
| 91 | Creme de milho | Sopas e caldos | Fácil | 25 min | 4 porções | `creme-de-milho` |
| 92 | Sopa de cebola gratinada | Sopas e caldos | Médio | 1 h 30 min | 4 porções | `sopa-de-cebola` |
| 93 | Caldo de galinha caseiro | Sopas e caldos | Fácil | 2 h 10 min | 8 xícaras | `caldo-de-galinha-caseiro` |
| 94 | Minestrone | Sopas e caldos | Médio | 1 h | 6 porções | `minestrone` |
| 95 | Pão de forma caseiro | Pães | Médio | 3 h 20 min | 16 fatias | `pao-de-forma-caseiro` |
| 96 | Pão sírio | Pães | Médio | 1 h 40 min | 8 pães | `pao-sirio` |
| 97 | Pão de alho | Pães | Fácil | 25 min | 6 porções | `pao-de-alho` |
| 98 | Bisnaguinha | Pães | Médio | 3 h 30 min | 30 pãezinhos | `bisnaguinha` |
| 99 | Pão de iogurte | Pães | Fácil | 1 h 10 min | 12 fatias | `pao-de-iogurte` |
| 100 | Pão de cebola | Pães | Médio | 2 h 30 min | 10 pães | `pao-de-cebola` |
| 101 | Pão de milho | Pães | Fácil | 1 h 5 min | 12 fatias | `pao-de-milho` |
| 102 | Torta de legumes | Tortas | Fácil | 1 h 10 min | 8 fatias | `torta-de-legumes` |
| 103 | Torta de atum | Tortas | Fácil | 1 h 10 min | 8 fatias | `torta-de-atum` |
| 104 | Torta de banana com canela | Tortas | Fácil | 1 h 15 min | 8 fatias | `torta-de-banana-com-canela` |
| 105 | Torta holandesa | Tortas | Médio | 6 h | 12 fatias | `torta-holandesa` |
| 106 | Cheesecake de goiabada | Tortas | Médio | 7 h | 12 fatias | `cheesecake-de-goiabada` |
| 107 | Torta de palmito | Tortas | Fácil | 1 h 10 min | 8 fatias | `torta-de-palmito` |
| 108 | Bolo de coco | Bolos | Fácil | 1 h 5 min | 12 fatias | `bolo-de-coco` |
| 109 | Bolo de iogurte | Bolos | Fácil | 55 min | 12 fatias | `bolo-de-iogurte` |
| 110 | Bolo de maçã | Bolos | Fácil | 1 h 10 min | 12 fatias | `bolo-de-maca` |
| 111 | Bolo de abacaxi invertido | Bolos | Médio | 1 h 20 min | 12 fatias | `bolo-de-abacaxi-invertido` |
| 112 | Bolo de milho cremoso | Bolos | Fácil | 1 h 5 min | 12 fatias | `bolo-de-milho-cremoso` |
| 113 | Bolo de mandioca | Bolos | Fácil | 1 h 10 min | 12 fatias | `bolo-de-mandioca` |
| 114 | Pão de ló | Bolos | Médio | 55 min | 10 fatias | `pao-de-lo` |
| 115 | Bolo de café com canela | Bolos | Fácil | 1 h | 12 fatias | `bolo-de-cafe-com-canela` |
| 116 | Quindim | Doces | Médio | 2 h 10 min | 12 quindins | `quindim` |
| 117 | Cocada branca | Doces | Fácil | 50 min | 20 cocadas | `cocada-branca` |
| 118 | Arroz-doce | Doces | Fácil | 1 h | 8 porções | `arroz-doce` |
| 119 | Mousse de chocolate | Doces | Médio | 4 h 10 min | 6 taças | `mousse-de-chocolate` |
| 120 | Pavê de bolacha | Doces | Fácil | 5 h | 10 porções | `pave-de-bolacha` |
| 121 | Doce de leite caseiro | Doces | Fácil | 2 h 30 min | 20 colheradas | `doce-de-leite-caseiro` |
| 122 | Bolinho de chuva | Doces | Fácil | 30 min | 30 bolinhos | `bolinho-de-chuva` |
| 123 | Churros caseiro | Doces | Médio | 1 h | 16 churros | `churros-caseiro` |
| 124 | Pé de moleque | Doces | Médio | 50 min | 20 pedaços | `pe-de-moleque` |
| 125 | Paçoca caseira | Doces | Fácil | 20 min | 20 paçocas | `pacoca` |
| 126 | Pudim de pão | Doces | Médio | 4 h 40 min | 10 fatias | `pudim-de-pao` |
| 127 | Salada de frutas | Doces | Fácil | 20 min | 6 porções | `salada-de-frutas` |
| 128 | Granola caseira | Outros | Fácil | 45 min | 10 porções | `granola-caseira` |
| 129 | Molho branco | Outros | Fácil | 15 min | 4 porções | `molho-branco` |
| 130 | Geleia de morango | Outros | Fácil | 1 h | 8 porções | `geleia-de-morango` |
| 131 | Pasta de amendoim | Outros | Fácil | 20 min | 12 porções | `pasta-de-amendoim` |
| 132 | Manteiga caseira | Outros | Fácil | 30 min | 200 g | `manteiga-caseira` |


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

- **Categoria:** Salgados (`salgados`)  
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

---

## 33. Arroz branco soltinho

- **Categoria:** Primeiros passos (`primeiros-passos`)  
- **Nível:** Fácil  
- **Tempo total:** 30 min  
- **Rendimento base:** 4 porções  
- **Ícone:** `icones/arroz-branco.svg` (Figma: `Receita/Arroz branco soltinho`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Arroz branco agulhinha | 1 xícara | sim |  |
| Água quente | 2 xícara | sim |  |
| Óleo | 1 colher de sopa | sim |  |
| Dente de alho | 1 un | sim |  |
| Sal | 1 colher de chá | sim |  |

**Passos**

1. **Preparar**. Pique o alho. Lave o arroz em uma peneira e escorra bem.
2. **Refogar o alho** _(timer: 2 min)_. Aqueça o óleo em uma panela e refogue o alho até perfumar, sem deixar queimar.
3. **Fritar o arroz** _(timer: 1 min)_. Junte o arroz e mexa até os grãos ficarem brilhantes.
4. **Juntar a água** _(timer: 8 min)_. Despeje a água quente, acrescente o sal e deixe ferver sem tampa até a água baixar quase toda.
5. **Cozinhar tampado** _(timer: 10 min)_. Abaixe o fogo ao mínimo, tampe a panela e não mexa.
6. **Descansar** _(timer: 5 min)_. Desligue o fogo e deixe a panela tampada. Solte os grãos com um garfo antes de servir.

---

## 34. Feijão de panela de pressão

- **Categoria:** Primeiros passos (`primeiros-passos`)  
- **Nível:** Fácil  
- **Tempo total:** 2 h 10 min  
- **Rendimento base:** 6 porções  
- **Ícone:** `icones/feijao-de-panela.svg` (Figma: `Receita/Feijão de panela de pressão`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Feijão carioca | 2 xícara | sim |  |
| Água para cozinhar | 1000 ml | sim |  |
| Cebola | 0,5 un | sim |  |
| Dente de alho | 3 un | sim |  |
| Folha de louro | 1 un | sim |  |
| Óleo | 1 colher de sopa | sim |  |
| Sal | 2 colher de chá | sim |  |

**Passos**

1. **Lavar o feijão**. Escolha os grãos em um prato, tirando pedrinhas e grãos estragados. Lave em água corrente.
2. **Deixar de molho** _(timer: 60 min)_. Cubra o feijão com água e deixe hidratar. Depois escorra e descarte essa água.
3. **Cozinhar na pressão** _(timer: 25 min)_. Na panela de pressão, coloque o feijão, o louro e água limpa até cobrir com 3 dedos acima dos grãos. Tampe e, depois que pegar pressão, conte o tempo.
4. **Esperar a pressão sair** _(timer: 10 min)_. Desligue o fogo e espere a pressão sair sozinha antes de abrir.
5. **Fazer o refogado** _(timer: 5 min)_. Em outra panela, refogue a cebola e o alho no óleo. Junte uma concha de feijão e amasse para engrossar o caldo.
6. **Apurar** _(timer: 10 min)_. Volte tudo para a panela de feijão, acerte o sal e deixe ferver para pegar gosto.

---

## 35. Ovo cozido no ponto

- **Categoria:** Primeiros passos (`primeiros-passos`)  
- **Nível:** Fácil  
- **Tempo total:** 20 min  
- **Rendimento base:** 4 ovos  
- **Ícone:** `icones/ovo-cozido.svg` (Figma: `Receita/Ovo cozido no ponto`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Ovos | 4 un | sim |  |
| Água para cozinhar | 1000 ml | não |  |
| Água gelada com gelo | 500 ml | não |  |

**Passos**

1. **Ferver a água**. Ferva a água em uma panela média, o suficiente para cobrir os ovos.
2. **Colocar os ovos**. Com uma colher, baixe os ovos na água fervendo, devagar, para não racharem. Abaixe o fogo para uma fervura leve.
3. **Cozinhar** _(timer: 10 min)_. Conte a partir daqui: 5 min dá gema mole, 7 min gema cremosa e 10 min gema firme.
4. **Gelar** _(timer: 5 min)_. Passe os ovos para uma tigela com água e gelo e deixe esfriar. Isso para o cozimento e ajuda a descascar.
5. **Descascar**. Bata a casca na bancada, role para trincar tudo e descasque sob um fio de água.

---

## 36. Ovo mexido cremoso

- **Categoria:** Primeiros passos (`primeiros-passos`)  
- **Nível:** Fácil  
- **Tempo total:** 10 min  
- **Rendimento base:** 2 porções  
- **Ícone:** `icones/ovo-mexido.svg` (Figma: `Receita/Ovo mexido cremoso`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Ovos | 3 un | sim |  |
| Manteiga | 1 colher de sopa | sim |  |
| Leite | 1 colher de sopa | sim | Água |
| Sal | 1 pitada | sim |  |

**Passos**

1. **Bater os ovos**. Quebre os ovos em uma tigela, junte o leite e o sal e bata com um garfo até misturar.
2. **Derreter a manteiga**. Aqueça uma frigideira antiaderente em fogo baixo e derreta a manteiga.
3. **Mexer devagar** _(timer: 3 min)_. Despeje os ovos e mexa sempre, raspando o fundo, até formar pedaços macios e ainda úmidos.
4. **Servir**. Tire do fogo ainda um pouco molhadinho, porque o calor da frigideira termina o cozimento.

---

## 37. Omelete simples

- **Categoria:** Primeiros passos (`primeiros-passos`)  
- **Nível:** Fácil  
- **Tempo total:** 10 min  
- **Rendimento base:** 1 omelete  
- **Ícone:** `icones/omelete-simples.svg` (Figma: `Receita/Omelete simples`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Ovos | 2 un | sim |  |
| Manteiga | 1 colher de sopa | sim |  |
| Queijo muçarela fatiado | 30 g | sim | Queijo minas |
| Sal | 1 pitada | sim |  |
| Orégano | 1 pitada | não |  |

**Passos**

1. **Bater os ovos**. Bata os ovos com o sal em uma tigela, sem exagerar na espuma.
2. **Aquecer a frigideira**. Derreta a manteiga em uma frigideira antiaderente pequena em fogo médio.
3. **Cozinhar** _(timer: 2 min)_. Despeje os ovos, incline a frigideira para espalhar e tampe. Cozinhe até a superfície firmar.
4. **Rechear e dobrar**. Coloque o queijo e o orégano em uma metade, dobre ao meio e deixe o queijo derreter por alguns segundos.

---

## 38. Purê de batata

- **Categoria:** Primeiros passos (`primeiros-passos`)  
- **Nível:** Fácil  
- **Tempo total:** 40 min  
- **Rendimento base:** 4 porções  
- **Ícone:** `icones/pure-de-batata.svg` (Figma: `Receita/Purê de batata`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Batata | 600 g | sim |  |
| Leite morno | 100 ml | sim |  |
| Manteiga | 30 g | sim |  |
| Sal | 1 colher de chá | sim |  |
| Noz-moscada | 1 pitada | não |  |

**Passos**

1. **Cortar as batatas**. Descasque e corte as batatas em pedaços iguais, para cozinharem juntos.
2. **Cozinhar** _(timer: 20 min)_. Cubra com água fria e sal, leve ao fogo e cozinhe até um garfo entrar sem resistência.
3. **Amassar**. Escorra bem e amasse as batatas ainda quentes com um espremedor ou garfo. Evite o liquidificador, que deixa o purê grudento.
4. **Dar o ponto**. Misture a manteiga e o leite aos poucos, mexendo até ficar cremoso. Tempere com sal e noz-moscada.

---

## 39. Frango grelhado

- **Categoria:** Primeiros passos (`primeiros-passos`)  
- **Nível:** Fácil  
- **Tempo total:** 35 min  
- **Rendimento base:** 2 porções  
- **Ícone:** `icones/frango-grelhado.svg` (Figma: `Receita/Frango grelhado`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Filé de peito de frango | 300 g | sim |  |
| Limão | 1 un | sim |  |
| Dente de alho | 2 un | sim |  |
| Sal | 1 colher de chá | sim |  |
| Pimenta-do-reino | 1 pitada | não |  |
| Azeite | 1 colher de sopa | sim |  |

**Passos**

1. **Temperar** _(timer: 15 min)_. Amasse o alho com o sal e misture com o suco do limão. Cubra os filés e deixe marinar.
2. **Aquecer a frigideira**. Aqueça uma frigideira com o azeite em fogo médio-alto.
3. **Grelhar** _(timer: 12 min)_. Grelhe os filés até dourar de um lado, vire e doure o outro. Corte um no meio para conferir: tem de estar branco por dentro, sem parte rosada.
4. **Descansar** _(timer: 3 min)_. Deixe os filés descansarem fora do fogo antes de cortar, para ficarem suculentos.

---

## 40. Bife acebolado

- **Categoria:** Primeiros passos (`primeiros-passos`)  
- **Nível:** Fácil  
- **Tempo total:** 25 min  
- **Rendimento base:** 2 porções  
- **Ícone:** `icones/bife-acebolado.svg` (Figma: `Receita/Bife acebolado`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Bife de contrafilé ou alcatra | 300 g | sim |  |
| Cebola grande | 1 un | sim |  |
| Sal | 1 colher de chá | sim |  |
| Pimenta-do-reino | 1 pitada | não |  |
| Óleo | 1 colher de sopa | sim |  |
| Manteiga | 1 colher de sopa | sim |  |

**Passos**

1. **Preparar a carne**. Tire os bifes da geladeira 15 minutos antes. Seque com papel toalha e tempere com sal e pimenta.
2. **Selar** _(timer: 5 min)_. Aqueça bem uma frigideira com o óleo e sele os bifes sem mexer, virando uma vez. Ajuste o ponto ao seu gosto.
3. **Descansar** _(timer: 3 min)_. Reserve os bifes em um prato, cobertos com papel alumínio.
4. **Dourar a cebola** _(timer: 8 min)_. Na mesma frigideira, derreta a manteiga e cozinhe a cebola fatiada com uma pitada de sal até ficar macia e dourada.
5. **Montar**. Volte os bifes para a frigideira só para aquecer e cubra com a cebola.

---

## 41. Carne moída refogada

- **Categoria:** Primeiros passos (`primeiros-passos`)  
- **Nível:** Fácil  
- **Tempo total:** 30 min  
- **Rendimento base:** 4 porções  
- **Ícone:** `icones/carne-moida-refogada.svg` (Figma: `Receita/Carne moída refogada`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Carne moída | 500 g | sim |  |
| Cebola | 1 un | sim |  |
| Dente de alho | 2 un | sim |  |
| Tomate | 1 un | sim |  |
| Óleo | 1 colher de sopa | sim |  |
| Sal | 1 colher de chá | sim |  |
| Cheiro-verde picado | 2 colher de sopa | não |  |

**Passos**

1. **Refogar a base** _(timer: 3 min)_. Aqueça o óleo e refogue a cebola picada e o alho até murchar.
2. **Dourar a carne** _(timer: 8 min)_. Junte a carne e mexa, soltando os pedaços, até perder a cor rosada e começar a dourar.
3. **Juntar o tomate**. Acrescente o tomate picado e o sal. Se secar, ponha um pouco de água.
4. **Cozinhar tampada** _(timer: 10 min)_. Tampe e cozinhe em fogo baixo até a carne ficar macia e com um pouco de molho.
5. **Finalizar**. Desligue o fogo e misture o cheiro-verde.

---

## 42. Farofa de manteiga

- **Categoria:** Primeiros passos (`primeiros-passos`)  
- **Nível:** Fácil  
- **Tempo total:** 15 min  
- **Rendimento base:** 6 porções  
- **Ícone:** `icones/farofa-de-manteiga.svg` (Figma: `Receita/Farofa de manteiga`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Farinha de mandioca | 2 xícara | sim |  |
| Manteiga | 45 g | sim |  |
| Cebola | 0,5 un | sim |  |
| Ovo | 1 un | sim |  |
| Sal | 0,5 colher de chá | sim |  |
| Cheiro-verde picado | 2 colher de sopa | não |  |

**Passos**

1. **Refogar a cebola** _(timer: 3 min)_. Derreta a manteiga em fogo médio e refogue a cebola picada até ficar transparente.
2. **Juntar o ovo**. Quebre o ovo na frigideira e mexa até cozinhar. Pule este passo se preferir sem ovo.
3. **Torrar a farinha** _(timer: 4 min)_. Adicione a farinha aos poucos, mexendo sem parar, em fogo baixo, até ficar sequinha e dourada.
4. **Temperar**. Acerte o sal, desligue o fogo e misture o cheiro-verde.

---

## 43. Legumes assados

- **Categoria:** Primeiros passos (`primeiros-passos`)  
- **Nível:** Fácil  
- **Tempo total:** 45 min  
- **Rendimento base:** 4 porções  
- **Ícone:** `icones/legumes-assados.svg` (Figma: `Receita/Legumes assados`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Batata | 300 g | sim |  |
| Cenoura | 2 un | sim |  |
| Abobrinha | 1 un | sim |  |
| Cebola | 1 un | sim |  |
| Dente de alho | 3 un | sim |  |
| Azeite | 3 colher de sopa | sim |  |
| Ervas secas (alecrim ou orégano) | 1 colher de chá | sim |  |
| Sal | 1 colher de chá | sim |  |

**Passos**

1. **Preaquecer**. Ligue o forno a 200 °C.
2. **Cortar**. Corte todos os legumes em pedaços de tamanho parecido, para assarem juntos. Deixe o alho com casca, amassado.
3. **Temperar**. Misture os legumes em uma assadeira com o azeite, o sal e as ervas, até ficarem bem untados.
4. **Assar** _(timer: 25 min)_. Asse na grade do meio do forno.
5. **Virar e terminar** _(timer: 15 min)_. Mexa os legumes e asse até dourarem nas bordas e ficarem macios por dentro.

---

## 44. Molho de tomate caseiro

- **Categoria:** Primeiros passos (`primeiros-passos`)  
- **Nível:** Fácil  
- **Tempo total:** 40 min  
- **Rendimento base:** 4 porções  
- **Ícone:** `icones/molho-de-tomate-caseiro.svg` (Figma: `Receita/Molho de tomate caseiro`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Tomate maduro | 1000 g | sim |  |
| Cebola | 1 un | sim |  |
| Dente de alho | 3 un | sim |  |
| Azeite | 3 colher de sopa | sim |  |
| Sal | 1 colher de chá | sim |  |
| Açúcar | 1 colher de chá | sim | Cenoura ralada |
| Manjericão ou orégano | 1 colher de sopa | não |  |

**Passos**

1. **Tirar a pele** _(timer: 1 min)_. Faça um corte em cruz na base dos tomates e mergulhe em água fervente. Passe para água fria e retire a pele.
2. **Picar**. Corte os tomates em pedaços, tirando o miolo duro. Pique a cebola e o alho.
3. **Refogar** _(timer: 3 min)_. Aqueça o azeite e refogue a cebola e o alho em fogo médio.
4. **Cozinhar o molho** _(timer: 25 min)_. Junte os tomates, o sal e o açúcar. Cozinhe em fogo baixo, com a tampa meio aberta, mexendo de vez em quando.
5. **Finalizar**. Amasse com um garfo ou bata para um molho mais liso. Acerte o sal e misture as ervas.

---

## 45. Batata rústica assada

- **Categoria:** Primeiros passos (`primeiros-passos`)  
- **Nível:** Fácil  
- **Tempo total:** 55 min  
- **Rendimento base:** 4 porções  
- **Ícone:** `icones/batata-rustica.svg` (Figma: `Receita/Batata rústica assada`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Batata | 800 g | sim |  |
| Azeite | 3 colher de sopa | sim |  |
| Dente de alho | 3 un | sim |  |
| Páprica | 1 colher de chá | sim |  |
| Ervas secas | 1 colher de chá | sim |  |
| Sal | 1 colher de chá | sim |  |

**Passos**

1. **Preaquecer**. Ligue o forno a 220 °C.
2. **Cortar**. Lave bem as batatas e corte em gomos, mantendo a casca. Seque com um pano.
3. **Temperar**. Misture as batatas com o azeite, o alho amassado, a páprica, as ervas e o sal.
4. **Assar** _(timer: 25 min)_. Espalhe em uma assadeira, sem amontoar, e asse.
5. **Virar** _(timer: 20 min)_. Vire os gomos e asse até ficarem crocantes por fora e macios por dentro.

---

## 46. Tapioca simples

- **Categoria:** Primeiros passos (`primeiros-passos`)  
- **Nível:** Fácil  
- **Tempo total:** 10 min  
- **Rendimento base:** 2 tapiocas  
- **Ícone:** `icones/tapioca-simples.svg` (Figma: `Receita/Tapioca simples`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Goma de tapioca hidratada | 150 g | sim |  |
| Queijo coalho ou muçarela | 60 g | sim |  |
| Manteiga | 1 colher de chá | sim |  |
| Sal | 1 pitada | sim |  |

**Passos**

1. **Peneirar**. Se a goma estiver empedrada, passe por uma peneira para ficar fofa.
2. **Espalhar**. Aqueça uma frigideira antiaderente seca em fogo médio e espalhe metade da goma, formando um disco.
3. **Cozinhar** _(timer: 1 min)_. Deixe até a goma firmar e unir. Não precisa de óleo.
4. **Rechear**. Coloque o queijo e a manteiga, dobre ao meio e deixe derreter. Repita com o resto da goma.

---

## 47. Panqueca de banana e aveia

- **Categoria:** Fit (`fit`)  
- **Nível:** Fácil  
- **Tempo total:** 15 min  
- **Rendimento base:** 6 panquecas  
- **Ícone:** `icones/panqueca-de-banana-e-aveia.svg` (Figma: `Receita/Panqueca de banana e aveia`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Banana madura | 2 un | sim |  |
| Ovos | 2 un | sim |  |
| Aveia em flocos finos | 40 g | sim |  |
| Canela em pó | 1 colher de chá | sim |  |
| Fermento químico | 0,5 colher de chá | sim |  |
| Óleo ou manteiga para untar | 1 colher de chá | não |  |

**Passos**

1. **Amassar a banana**. Amasse bem as bananas em uma tigela, até virar um purê.
2. **Misturar**. Junte os ovos, a aveia, a canela e o fermento e mexa até a massa ficar uniforme.
3. **Descansar** _(timer: 5 min)_. Deixe a massa parada para a aveia hidratar e engrossar.
4. **Dourar um lado** _(timer: 2 min)_. Unte levemente uma frigideira antiaderente, em fogo baixo, e coloque 2 colheres de massa por panqueca. Cozinhe até aparecerem bolhas.
5. **Virar** _(timer: 1 min)_. Vire com cuidado e doure o outro lado.

---

## 48. Crepioca

- **Categoria:** Fit (`fit`)  
- **Nível:** Fácil  
- **Tempo total:** 10 min  
- **Rendimento base:** 1 crepioca  
- **Ícone:** `icones/crepioca.svg` (Figma: `Receita/Crepioca`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Ovo | 1 un | sim |  |
| Goma de tapioca hidratada | 30 g | sim |  |
| Queijo muçarela | 30 g | sim |  |
| Sal | 1 pitada | sim |  |
| Óleo para untar | 1 colher de chá | não |  |

**Passos**

1. **Bater**. Bata o ovo com a goma e o sal até ficar liso.
2. **Cozinhar** _(timer: 2 min)_. Unte uma frigideira antiaderente pequena, em fogo médio-baixo, despeje a massa e espalhe. Cozinhe até firmar embaixo.
3. **Virar** _(timer: 1 min)_. Vire e cozinhe o outro lado rapidamente.
4. **Rechear**. Coloque o queijo em uma metade, dobre e deixe derreter.

---

## 49. Overnight oats

- **Categoria:** Fit (`fit`)  
- **Nível:** Fácil  
- **Tempo total:** 8 h 5 min  
- **Rendimento base:** 1 pote  
- **Ícone:** `icones/overnight-oats.svg` (Figma: `Receita/Overnight oats`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Aveia em flocos | 40 g | sim |  |
| Iogurte natural | 120 g | sim |  |
| Leite | 100 ml | sim | Bebida vegetal |
| Chia | 1 colher de chá | sim |  |
| Mel | 1 colher de chá | sim |  |
| Banana ou outra fruta | 1 un | não |  |

**Passos**

1. **Misturar**. Em um pote com tampa, misture a aveia, o iogurte, o leite, a chia e o mel.
2. **Gelar** _(timer: 480 min)_. Tampe e deixe na geladeira de um dia para o outro, para a aveia amolecer e o creme firmar.
3. **Servir**. Mexa, cubra com a fruta em rodelas e sirva gelado.

---

## 50. Muffin de banana e aveia

- **Categoria:** Fit (`fit`)  
- **Nível:** Fácil  
- **Tempo total:** 35 min  
- **Rendimento base:** 10 muffins  
- **Ícone:** `icones/muffin-de-banana-e-aveia.svg` (Figma: `Receita/Muffin de banana e aveia`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Banana madura | 3 un | sim |  |
| Ovos | 2 un | sim |  |
| Aveia em flocos | 1 xícara | sim |  |
| Mel | 2 colher de sopa | sim |  |
| Óleo | 2 colher de sopa | sim |  |
| Canela em pó | 1 colher de chá | sim |  |
| Fermento químico | 2 colher de chá | sim |  |
| Uvas-passas | 2 colher de sopa | não |  |

**Passos**

1. **Preaquecer**. Ligue o forno a 180 °C e forre uma forma de muffins com forminhas.
2. **Misturar**. Amasse as bananas e misture com os ovos, o mel e o óleo. Junte a aveia, a canela e o fermento e mexa até uniformizar.
3. **Rechear**. Misture as uvas-passas e distribua a massa nas forminhas, até 2/3 da altura.
4. **Assar** _(timer: 20 min)_. Asse até dourar e um palito sair limpo do centro.
5. **Esfriar** _(timer: 5 min)_. Deixe amornar antes de desenformar.

---

## 51. Cookie de aveia e banana

- **Categoria:** Fit (`fit`)  
- **Nível:** Fácil  
- **Tempo total:** 25 min  
- **Rendimento base:** 12 cookies  
- **Ícone:** `icones/cookie-de-aveia-e-banana.svg` (Figma: `Receita/Cookie de aveia e banana`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Banana madura | 2 un | sim |  |
| Aveia em flocos | 1,5 xícara | sim |  |
| Canela em pó | 1 colher de chá | sim |  |
| Gotas de chocolate | 30 g | sim | Uvas-passas |

**Passos**

1. **Preaquecer**. Ligue o forno a 180 °C e forre uma assadeira com papel manteiga.
2. **Misturar**. Amasse as bananas e misture com a aveia, a canela e as gotas de chocolate.
3. **Descansar** _(timer: 5 min)_. Espere a aveia absorver a umidade da banana.
4. **Modelar**. Faça bolinhas, ponha na assadeira com espaço entre elas e achate com as costas de uma colher.
5. **Assar** _(timer: 15 min)_. Asse até dourar nas bordas.

---

## 52. Brownie de feijão-preto

- **Categoria:** Fit (`fit`)  
- **Nível:** Fácil  
- **Tempo total:** 1 h 10 min  
- **Rendimento base:** 12 pedaços  
- **Ícone:** `icones/brownie-de-feijao-preto.svg` (Figma: `Receita/Brownie de feijão-preto`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Feijão-preto cozido sem tempero | 400 g | sim |  |
| Ovos | 2 un | sim |  |
| Cacau em pó | 40 g | sim |  |
| Açúcar mascavo | 80 g | sim |  |
| Óleo de coco | 3 colher de sopa | sim | Manteiga derretida |
| Fermento químico | 1 colher de chá | sim |  |
| Essência de baunilha | 1 colher de chá | sim |  |
| Sal | 1 pitada | sim |  |

**Passos**

1. **Preparar**. Ligue o forno a 180 °C e unte uma forma de 20 cm. Lave o feijão em uma peneira e escorra muito bem.
2. **Bater**. Bata todos os ingredientes em um liquidificador ou processador até a massa ficar bem lisa, sem pedacinhos de feijão.
3. **Assar** _(timer: 25 min)_. Despeje na forma e asse até firmar nas bordas. O centro pode ficar levemente úmido.
4. **Esfriar** _(timer: 30 min)_. Deixe esfriar completamente antes de cortar, para firmar e não desmanchar.

---

## 53. Pão de aveia de frigideira

- **Categoria:** Fit (`fit`)  
- **Nível:** Fácil  
- **Tempo total:** 20 min  
- **Rendimento base:** 2 pães  
- **Ícone:** `icones/pao-de-aveia-de-frigideira.svg` (Figma: `Receita/Pão de aveia de frigideira`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Aveia em flocos finos | 60 g | sim |  |
| Ovo | 1 un | sim |  |
| Iogurte natural | 3 colher de sopa | sim |  |
| Fermento químico | 0,5 colher de chá | sim |  |
| Sal | 1 pitada | sim |  |
| Óleo para untar | 1 colher de chá | não |  |

**Passos**

1. **Misturar**. Misture a aveia, o ovo, o iogurte, o fermento e o sal até formar uma massa grossa.
2. **Descansar** _(timer: 5 min)_. Deixe a aveia hidratar.
3. **Dourar o primeiro lado** _(timer: 4 min)_. Unte uma frigideira antiaderente, coloque a massa em dois discos, tampe e cozinhe em fogo baixo.
4. **Dourar o segundo lado** _(timer: 4 min)_. Vire com cuidado e cozinhe tampado até firmar e dourar.

---

## 54. Pão de batata-doce

- **Categoria:** Fit (`fit`)  
- **Nível:** Médio  
- **Tempo total:** 1 h  
- **Rendimento base:** 8 fatias  
- **Ícone:** `icones/pao-de-batata-doce.svg` (Figma: `Receita/Pão de batata-doce`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Batata-doce cozida e amassada | 250 g | sim |  |
| Aveia em flocos finos | 1 xícara | sim |  |
| Ovos | 2 un | sim |  |
| Azeite | 1 colher de sopa | sim |  |
| Fermento químico | 1 colher de sopa | sim |  |
| Sal | 1 pitada | sim |  |

**Passos**

1. **Preparar**. Ligue o forno a 180 °C e unte e enfarinhe com aveia uma forma de pão pequena.
2. **Misturar**. Amasse a batata-doce ainda morna e misture com os ovos, o azeite e o sal. Junte a aveia e, por último, o fermento.
3. **Assar** _(timer: 35 min)_. Coloque a massa na forma e asse até dourar e um palito sair limpo.
4. **Esfriar** _(timer: 10 min)_. Espere amornar antes de desenformar e fatiar.

---

## 55. Bolo de caneca de cacau

- **Categoria:** Fit (`fit`)  
- **Nível:** Fácil  
- **Tempo total:** 8 min  
- **Rendimento base:** 1 caneca  
- **Ícone:** `icones/bolo-de-caneca-de-cacau.svg` (Figma: `Receita/Bolo de caneca de cacau`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Ovo | 1 un | sim |  |
| Cacau em pó | 2 colher de sopa | sim |  |
| Aveia em flocos finos | 3 colher de sopa | sim |  |
| Leite | 3 colher de sopa | sim |  |
| Açúcar mascavo | 1 colher de sopa | sim | Mel |
| Óleo | 1 colher de sopa | sim |  |
| Fermento químico | 0,5 colher de chá | sim |  |

**Passos**

1. **Misturar**. Em uma caneca grande de 300 ml, misture o ovo, o óleo e o leite com um garfo. Junte o cacau, a aveia, o açúcar e o fermento.
2. **Cozinhar no micro-ondas** _(timer: 1 min 30 s)_. Leve ao micro-ondas em potência alta. Se ainda estiver úmido no centro, volte por mais 15 segundos.
3. **Esperar** _(timer: 1 min)_. Deixe descansar um minuto antes de comer, com cuidado: a caneca fica quente.

---

## 56. Barrinha de cereais

- **Categoria:** Fit (`fit`)  
- **Nível:** Fácil  
- **Tempo total:** 1 h 10 min  
- **Rendimento base:** 12 barrinhas  
- **Ícone:** `icones/barrinha-de-cereais.svg` (Figma: `Receita/Barrinha de cereais`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Aveia em flocos | 1,5 xícara | sim |  |
| Pasta de amendoim | 120 g | sim |  |
| Mel | 4 colher de sopa | sim |  |
| Castanhas picadas | 60 g | sim |  |
| Uvas-passas | 3 colher de sopa | sim |  |
| Sal | 1 pitada | sim |  |

**Passos**

1. **Preaquecer**. Ligue o forno a 160 °C e forre uma forma retangular com papel manteiga.
2. **Misturar**. Aqueça levemente a pasta de amendoim com o mel até ficar líquida. Misture com a aveia, as castanhas, as passas e o sal.
3. **Apertar**. Espalhe na forma e pressione bem com as costas de uma colher, para a barrinha não esfarelar.
4. **Assar** _(timer: 20 min)_. Asse até dourar de leve nas bordas.
5. **Esfriar e cortar** _(timer: 30 min)_. Deixe esfriar por completo na forma antes de cortar em 12 barras.

---

## 57. Pudim de chia

- **Categoria:** Fit (`fit`)  
- **Nível:** Fácil  
- **Tempo total:** 4 h 10 min  
- **Rendimento base:** 1 taça  
- **Ícone:** `icones/pudim-de-chia.svg` (Figma: `Receita/Pudim de chia`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Chia | 2 colher de sopa | sim |  |
| Leite ou bebida vegetal | 120 ml | sim |  |
| Mel | 1 colher de chá | sim |  |
| Frutas picadas | 0,5 xícara | não |  |

**Passos**

1. **Misturar**. Em um copo, misture a chia, o leite e o mel com um garfo.
2. **Mexer de novo** _(timer: 10 min)_. Deixe parado um pouco e mexa outra vez, para a chia não formar bolinhas.
3. **Gelar** _(timer: 240 min)_. Tampe e leve à geladeira, até a chia absorver o líquido e formar um gel.
4. **Servir**. Cubra com as frutas picadas.

---

## 58. Mousse de abacate com cacau

- **Categoria:** Fit (`fit`)  
- **Nível:** Fácil  
- **Tempo total:** 35 min  
- **Rendimento base:** 2 taças  
- **Ícone:** `icones/mousse-de-abacate-com-cacau.svg` (Figma: `Receita/Mousse de abacate com cacau`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Abacate maduro | 1 un | sim |  |
| Cacau em pó | 3 colher de sopa | sim |  |
| Mel | 2 colher de sopa | sim |  |
| Leite | 3 colher de sopa | sim |  |
| Essência de baunilha | 1 colher de chá | sim |  |
| Sal | 1 pitada | sim |  |

**Passos**

1. **Bater**. Bata no liquidificador ou processador o abacate, o cacau, o mel, o leite, a baunilha e o sal até ficar bem liso.
2. **Provar**. Prove e ajuste o mel ou o cacau ao seu gosto.
3. **Gelar** _(timer: 30 min)_. Divida em taças e leve à geladeira até firmar.

---

## 59. Hambúrguer de grão-de-bico

- **Categoria:** Fit (`fit`)  
- **Nível:** Fácil  
- **Tempo total:** 50 min  
- **Rendimento base:** 6 hambúrgueres  
- **Ícone:** `icones/hamburguer-de-grao-de-bico.svg` (Figma: `Receita/Hambúrguer de grão-de-bico`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Grão-de-bico cozido | 400 g | sim |  |
| Cebola | 0,5 un | sim |  |
| Dente de alho | 2 un | sim |  |
| Aveia em flocos | 50 g | sim |  |
| Cominho em pó | 1 colher de chá | sim |  |
| Salsinha picada | 2 colher de sopa | sim |  |
| Suco de limão | 1 colher de sopa | sim |  |
| Azeite | 1 colher de sopa | sim |  |
| Sal | 1 colher de chá | sim |  |

**Passos**

1. **Triturar**. Escorra bem o grão-de-bico. Bata no processador com a cebola, o alho, o cominho, o limão, o azeite e o sal, sem virar um purê liso.
2. **Misturar**. Passe para uma tigela e junte a aveia e a salsinha. A massa deve ficar firme para modelar.
3. **Modelar** _(timer: 15 min)_. Faça 6 bolas e achate. Leve à geladeira para firmar.
4. **Assar** _(timer: 15 min)_. Preaqueça o forno a 200 °C e asse sobre papel manteiga.
5. **Virar** _(timer: 10 min)_. Vire os hambúrgueres e asse até dourar dos dois lados.

---

## 60. Salada de quinoa com legumes

- **Categoria:** Fit (`fit`)  
- **Nível:** Fácil  
- **Tempo total:** 35 min  
- **Rendimento base:** 4 porções  
- **Ícone:** `icones/salada-de-quinoa.svg` (Figma: `Receita/Salada de quinoa com legumes`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Quinoa | 1 xícara | sim |  |
| Água | 2 xícara | sim |  |
| Pepino | 1 un | sim |  |
| Tomate-cereja | 150 g | sim |  |
| Cenoura ralada | 1 un | sim |  |
| Salsinha picada | 2 colher de sopa | sim |  |
| Azeite | 3 colher de sopa | sim |  |
| Suco de limão | 2 colher de sopa | sim |  |
| Sal | 1 colher de chá | sim |  |

**Passos**

1. **Lavar a quinoa**. Lave a quinoa em uma peneira fina, sob água corrente, esfregando com a mão. Isso tira o amargor.
2. **Cozinhar** _(timer: 15 min)_. Leve a quinoa com a água e uma pitada de sal ao fogo. Quando ferver, abaixe o fogo, tampe e cozinhe até secar.
3. **Descansar** _(timer: 5 min)_. Desligue e deixe tampada, depois solte com um garfo.
4. **Picar os legumes**. Corte o pepino e os tomates em cubos pequenos.
5. **Misturar**. Junte a quinoa fria com os legumes, a cenoura e a salsinha. Tempere com o azeite, o limão e o sal.

---

## 61. Espaguete alho e óleo

- **Categoria:** Massas (`massas`)  
- **Nível:** Fácil  
- **Tempo total:** 20 min  
- **Rendimento base:** 3 porções  
- **Ícone:** `icones/espaguete-alho-e-oleo.svg` (Figma: `Receita/Espaguete alho e óleo`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Espaguete | 250 g | sim |  |
| Água para cozinhar a massa | 2000 ml | não |  |
| Sal grosso para a água | 1 colher de sopa | não |  |
| Dente de alho | 4 un | sim |  |
| Azeite | 60 ml | sim |  |
| Pimenta calabresa | 1 pitada | não |  |
| Salsinha picada | 2 colher de sopa | não |  |

**Passos**

1. **Ferver a água**. Leve a água com o sal grosso ao fogo e espere ferver forte.
2. **Cozinhar a massa** _(timer: 8 min)_. Cozinhe o espaguete pelo tempo da embalagem, menos 1 minuto. Antes de escorrer, reserve uma xícara da água do cozimento.
3. **Dourar o alho** _(timer: 3 min)_. Enquanto isso, aqueça o azeite com o alho fatiado em fogo baixo até dourar de leve, sem queimar.
4. **Juntar** _(timer: 1 min)_. Misture o espaguete escorrido ao alho com um pouco da água reservada. Mexa em fogo médio para criar um molho brilhante.
5. **Finalizar**. Desligue o fogo e misture a pimenta e a salsinha.

---

## 62. Espaguete ao sugo

- **Categoria:** Massas (`massas`)  
- **Nível:** Fácil  
- **Tempo total:** 30 min  
- **Rendimento base:** 4 porções  
- **Ícone:** `icones/espaguete-ao-sugo.svg` (Figma: `Receita/Espaguete ao sugo`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Espaguete | 400 g | sim |  |
| Água para cozinhar a massa | 2000 ml | não |  |
| Sal grosso para a água | 1 colher de sopa | não |  |
| Tomate pelado em lata | 400 g | sim |  |
| Dente de alho | 2 un | sim |  |
| Azeite | 3 colher de sopa | sim |  |
| Folhas de manjericão | 6 un | não |  |
| Sal | 1 colher de chá | sim |  |
| Parmesão ralado | 4 colher de sopa | não |  |

**Passos**

1. **Fazer o molho** _(timer: 2 min)_. Doure o alho no azeite em fogo baixo. Junte os tomates amassados com as mãos e o sal.
2. **Apurar o molho** _(timer: 15 min)_. Cozinhe em fogo baixo, mexendo de vez em quando, até engrossar.
3. **Cozinhar a massa** _(timer: 9 min)_. Em outra panela, ferva a água com o sal grosso e cozinhe o espaguete até ficar al dente.
4. **Misturar**. Escorra a massa e misture ao molho com as folhas de manjericão rasgadas.
5. **Servir**. Sirva com o parmesão ralado por cima.

---

## 63. Espaguete à bolonhesa

- **Categoria:** Massas (`massas`)  
- **Nível:** Fácil  
- **Tempo total:** 1 h 10 min  
- **Rendimento base:** 4 porções  
- **Ícone:** `icones/espaguete-a-bolonhesa.svg` (Figma: `Receita/Espaguete à bolonhesa`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Espaguete | 400 g | sim |  |
| Água para cozinhar a massa | 2000 ml | não |  |
| Sal grosso para a água | 1 colher de sopa | não |  |
| Carne moída | 400 g | sim |  |
| Cebola | 1 un | sim |  |
| Cenoura | 1 un | sim |  |
| Dente de alho | 2 un | sim |  |
| Extrato de tomate | 2 colher de sopa | sim |  |
| Tomate pelado em lata | 400 g | sim |  |
| Azeite | 2 colher de sopa | sim |  |
| Sal | 1 colher de chá | sim |  |
| Parmesão ralado | 4 colher de sopa | não |  |

**Passos**

1. **Refogar os legumes** _(timer: 5 min)_. Aqueça o azeite e refogue a cebola, a cenoura ralada e o alho até amaciar.
2. **Dourar a carne** _(timer: 10 min)_. Junte a carne moída e mexa, soltando os pedaços, até dourar.
3. **Fazer o molho**. Acrescente o extrato de tomate, os tomates amassados, o sal e meia xícara de água.
4. **Apurar** _(timer: 30 min)_. Cozinhe em fogo baixo, com a tampa meio aberta, mexendo de vez em quando.
5. **Cozinhar a massa** _(timer: 9 min)_. Ferva a água com o sal grosso e cozinhe o espaguete até ficar al dente.
6. **Servir**. Escorra e sirva com o molho por cima e o parmesão.

---

## 64. Carbonara

- **Categoria:** Massas (`massas`)  
- **Nível:** Médio  
- **Tempo total:** 30 min  
- **Rendimento base:** 3 porções  
- **Ícone:** `icones/carbonara.svg` (Figma: `Receita/Carbonara`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Espaguete | 300 g | sim |  |
| Água para cozinhar a massa | 2000 ml | não |  |
| Sal grosso para a água | 1 colher de sopa | não |  |
| Bacon em cubos | 150 g | sim |  |
| Gemas | 3 un | sim |  |
| Ovo inteiro | 1 un | sim |  |
| Parmesão ralado | 60 g | sim |  |
| Pimenta-do-reino moída na hora | 1 colher de chá | sim |  |

**Passos**

1. **Preparar o creme**. Misture as gemas, o ovo, o parmesão e a pimenta em uma tigela. Use ovos frescos e limpos.
2. **Fritar o bacon** _(timer: 8 min)_. Frite o bacon em uma frigideira, sem óleo, até ficar dourado e crocante. Desligue o fogo.
3. **Cozinhar a massa** _(timer: 9 min)_. Ferva a água com o sal grosso e cozinhe o espaguete até ficar al dente. Reserve uma xícara da água do cozimento.
4. **Misturar fora do fogo**. Junte o espaguete escorrido ao bacon, com o fogo desligado. Despeje o creme de ovos e mexa rápido, juntando água da massa aos poucos, até ficar cremoso.
5. **Servir**. Sirva na hora, com mais pimenta e parmesão.

---

## 65. Fettuccine ao molho branco

- **Categoria:** Massas (`massas`)  
- **Nível:** Fácil  
- **Tempo total:** 25 min  
- **Rendimento base:** 3 porções  
- **Ícone:** `icones/fettuccine-ao-molho-branco.svg` (Figma: `Receita/Fettuccine ao molho branco`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Fettuccine | 300 g | sim |  |
| Água para cozinhar a massa | 2000 ml | não |  |
| Sal grosso para a água | 1 colher de sopa | não |  |
| Manteiga | 30 g | sim |  |
| Creme de leite | 200 g | sim |  |
| Parmesão ralado | 60 g | sim |  |
| Noz-moscada | 1 pitada | não |  |
| Pimenta-do-reino | 1 pitada | não |  |

**Passos**

1. **Cozinhar a massa** _(timer: 10 min)_. Ferva a água com o sal grosso e cozinhe o fettuccine até ficar al dente. Reserve meia xícara da água.
2. **Derreter a manteiga**. Em uma frigideira grande, derreta a manteiga em fogo baixo.
3. **Fazer o molho** _(timer: 3 min)_. Junte o creme de leite e metade do parmesão. Mexa até aquecer, sem ferver forte.
4. **Misturar**. Coloque o fettuccine no molho, com um pouco da água reservada, e tempere com noz-moscada e pimenta.
5. **Servir**. Sirva com o restante do parmesão por cima.

---

## 66. Penne ao pesto

- **Categoria:** Massas (`massas`)  
- **Nível:** Fácil  
- **Tempo total:** 25 min  
- **Rendimento base:** 3 porções  
- **Ícone:** `icones/penne-ao-pesto.svg` (Figma: `Receita/Penne ao pesto`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Penne | 300 g | sim |  |
| Água para cozinhar a massa | 2000 ml | não |  |
| Sal grosso para a água | 1 colher de sopa | não |  |
| Folhas de manjericão | 40 g | sim |  |
| Castanha-de-caju ou nozes | 40 g | sim |  |
| Parmesão ralado | 40 g | sim |  |
| Dente de alho | 1 un | sim |  |
| Azeite | 80 ml | sim |  |
| Sal | 1 pitada | sim |  |

**Passos**

1. **Bater o pesto**. Bata o manjericão, as castanhas, o parmesão, o alho e o sal no processador, juntando o azeite aos poucos, até formar um molho espesso.
2. **Cozinhar a massa** _(timer: 10 min)_. Ferva a água com o sal grosso e cozinhe o penne até ficar al dente. Reserve meia xícara da água.
3. **Misturar**. Com o fogo desligado, misture o penne ao pesto, juntando um pouco da água da massa para soltar o molho.
4. **Servir**. Sirva morno, com folhas de manjericão por cima.

---

## 67. Lasanha à bolonhesa

- **Categoria:** Massas (`massas`)  
- **Nível:** Médio  
- **Tempo total:** 2 h  
- **Rendimento base:** 8 porções  
- **Ícone:** `icones/lasanha-a-bolonhesa.svg` (Figma: `Receita/Lasanha à bolonhesa`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Massa de lasanha pré-cozida | 250 g | sim |  |
| Carne moída | 500 g | sim |  |
| Cebola | 1 un | sim |  |
| Dente de alho | 2 un | sim |  |
| Tomate pelado em lata | 400 g | sim |  |
| Molho de tomate | 300 g | sim |  |
| Leite | 600 ml | sim |  |
| Manteiga | 40 g | sim |  |
| Farinha de trigo | 40 g | sim |  |
| Queijo muçarela fatiado | 300 g | sim |  |
| Parmesão ralado | 50 g | não |  |
| Sal | 2 colher de chá | sim |  |
| Noz-moscada | 1 pitada | não |  |

**Passos**

1. **Fazer a bolonhesa** _(timer: 10 min)_. Refogue a cebola e o alho, doure a carne e junte os tomates amassados, o molho e metade do sal.
2. **Apurar o molho** _(timer: 20 min)_. Cozinhe em fogo baixo, com a tampa meio aberta.
3. **Fazer o molho branco** _(timer: 8 min)_. Derreta a manteiga, junte a farinha e mexa por 1 minuto. Adicione o leite aos poucos, mexendo, com o sal e a noz-moscada, até engrossar.
4. **Montar**. Em um refratário, alterne molho bolonhesa, massa, molho branco e muçarela, terminando com molho branco, muçarela e parmesão.
5. **Assar coberta** _(timer: 25 min)_. Preaqueça o forno a 180 °C. Cubra com papel alumínio e asse.
6. **Gratinar** _(timer: 15 min)_. Retire o papel e asse até dourar por cima.
7. **Descansar** _(timer: 10 min)_. Espere antes de cortar, para a lasanha firmar.

---

## 68. Nhoque de batata

- **Categoria:** Massas (`massas`)  
- **Nível:** Médio  
- **Tempo total:** 1 h 40 min  
- **Rendimento base:** 4 porções  
- **Ícone:** `icones/nhoque-de-batata.svg` (Figma: `Receita/Nhoque de batata`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Batata lavada | 1000 g | sim |  |
| Farinha de trigo | 300 g | sim |  |
| Ovo | 1 un | sim |  |
| Sal | 1 colher de chá | sim |  |
| Noz-moscada | 1 pitada | não |  |
| Água para cozinhar a massa | 2000 ml | não |  |
| Sal grosso para a água | 1 colher de sopa | não |  |

**Passos**

1. **Cozinhar as batatas** _(timer: 30 min)_. Cozinhe as batatas inteiras e com casca, em água, até um garfo entrar sem resistência. A casca evita que absorvam água.
2. **Amassar** _(timer: 10 min)_. Descasque ainda quentes e passe no espremedor. Espalhe para soltar o vapor e deixe amornar.
3. **Fazer a massa**. Misture o ovo, o sal, a noz-moscada e a farinha aos poucos, mexendo só até ficar lisa e macia. Não sove demais.
4. **Modelar**. Faça rolinhos, corte em pedaços de 2 cm e marque com as costas de um garfo, em uma bancada enfarinhada.
5. **Cozinhar** _(timer: 3 min)_. Ferva a água com o sal grosso e cozinhe poucos nhoques de cada vez, até subirem à superfície.
6. **Servir**. Retire com escumadeira e sirva com molho de tomate ou manteiga.

---

## 69. Massa fresca caseira

- **Categoria:** Massas (`massas`)  
- **Nível:** Médio  
- **Tempo total:** 1 h 10 min  
- **Rendimento base:** 4 porções  
- **Ícone:** `icones/massa-fresca-caseira.svg` (Figma: `Receita/Massa fresca caseira`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Farinha de trigo | 300 g | sim |  |
| Ovos | 3 un | sim |  |
| Água | 1 colher de sopa | sim |  |
| Sal | 1 pitada | sim |  |
| Água para cozinhar a massa | 2000 ml | não |  |
| Sal grosso para a água | 1 colher de sopa | não |  |

**Passos**

1. **Montar a massa**. Faça um monte de farinha com um buraco no meio. Coloque os ovos, a água e o sal e misture com um garfo, chamando a farinha.
2. **Sovar** _(timer: 10 min)_. Sove com as mãos até a massa ficar lisa e elástica.
3. **Descansar** _(timer: 30 min)_. Embrulhe em filme plástico e deixe descansar em temperatura ambiente.
4. **Abrir**. Abra a massa com um rolo, em uma bancada enfarinhada, até ficar bem fina.
5. **Cortar**. Enfarinhe, enrole e corte tiras de 1 cm. Solte os fios.
6. **Cozinhar** _(timer: 3 min)_. Ferva a água com o sal grosso e cozinhe a massa por pouco tempo, até subir.

---

## 70. Macarrão de forno

- **Categoria:** Massas (`massas`)  
- **Nível:** Fácil  
- **Tempo total:** 1 h  
- **Rendimento base:** 6 porções  
- **Ícone:** `icones/macarrao-de-forno.svg` (Figma: `Receita/Macarrão de forno`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Macarrão parafuso ou penne | 400 g | sim |  |
| Água para cozinhar a massa | 2000 ml | não |  |
| Sal grosso para a água | 1 colher de sopa | não |  |
| Molho de tomate | 500 g | sim |  |
| Presunto picado | 150 g | sim |  |
| Queijo muçarela | 200 g | sim |  |
| Creme de leite | 200 g | sim |  |
| Parmesão ralado | 3 colher de sopa | não |  |

**Passos**

1. **Cozinhar a massa** _(timer: 8 min)_. Ferva a água com o sal grosso e cozinhe o macarrão por 2 minutos a menos que o tempo da embalagem. Escorra.
2. **Preaquecer**. Ligue o forno a 200 °C.
3. **Misturar**. Misture o macarrão com o molho, o presunto e o creme de leite.
4. **Montar**. Coloque em um refratário, cubra com a muçarela e o parmesão.
5. **Gratinar** _(timer: 25 min)_. Asse até o queijo derreter e dourar.

---

## 71. Panqueca de carne

- **Categoria:** Massas (`massas`)  
- **Nível:** Médio  
- **Tempo total:** 1 h 10 min  
- **Rendimento base:** 12 panquecas  
- **Ícone:** `icones/panqueca-de-carne.svg` (Figma: `Receita/Panqueca de carne`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Leite | 480 ml | sim |  |
| Ovos | 2 un | sim |  |
| Farinha de trigo | 190 g | sim |  |
| Óleo | 1 colher de sopa | sim |  |
| Sal | 1 colher de chá | sim |  |
| Carne moída | 400 g | sim |  |
| Cebola | 1 un | sim |  |
| Dente de alho | 2 un | sim |  |
| Molho de tomate | 500 g | sim |  |
| Queijo muçarela | 150 g | sim |  |

**Passos**

1. **Bater a massa** _(timer: 10 min)_. Bata o leite, os ovos, a farinha, o óleo e o sal no liquidificador até ficar liso. Deixe descansar.
2. **Fazer o recheio** _(timer: 12 min)_. Refogue a cebola e o alho, junte a carne e cozinhe, mexendo, até dourar. Tempere e misture um pouco do molho.
3. **Fritar as panquecas** _(timer: 1 min)_. Em uma frigideira antiaderente untada, cozinhe uma concha pequena de massa por vez, virando quando firmar.
4. **Rechear**. Ponha uma colher de recheio em cada panqueca e enrole.
5. **Gratinar** _(timer: 15 min)_. Arrume em um refratário com molho e queijo por cima. Asse a 180 °C até o queijo derreter.

---

## 72. Talharim com frango e brócolis

- **Categoria:** Massas (`massas`)  
- **Nível:** Fácil  
- **Tempo total:** 35 min  
- **Rendimento base:** 3 porções  
- **Ícone:** `icones/talharim-com-frango-e-brocolis.svg` (Figma: `Receita/Talharim com frango e brócolis`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Talharim | 300 g | sim |  |
| Água para cozinhar a massa | 2000 ml | não |  |
| Sal grosso para a água | 1 colher de sopa | não |  |
| Filé de peito de frango | 300 g | sim |  |
| Brócolis em floretes | 200 g | sim |  |
| Dente de alho | 2 un | sim |  |
| Creme de leite | 200 g | sim |  |
| Azeite | 2 colher de sopa | sim |  |
| Sal | 1 colher de chá | sim |  |
| Parmesão ralado | 2 colher de sopa | não |  |

**Passos**

1. **Cozinhar a massa** _(timer: 9 min)_. Ferva a água com o sal grosso. Cozinhe o talharim até ficar quase al dente e junte o brócolis nos últimos 3 minutos. Escorra.
2. **Dourar o frango** _(timer: 7 min)_. Corte o frango em cubos e tempere. Doure no azeite com o alho até não restar parte rosada por dentro.
3. **Fazer o molho** _(timer: 2 min)_. Junte o creme de leite e mexa até aquecer.
4. **Misturar**. Coloque o talharim e o brócolis no frango e mexa para cobrir de molho.
5. **Servir**. Sirva com parmesão ralado.

---

## 73. Coxinha

- **Categoria:** Salgados (`salgados`)  
- **Nível:** Médio  
- **Tempo total:** 2 h 10 min  
- **Rendimento base:** 25 coxinhas  
- **Ícone:** `icones/coxinha.svg` (Figma: `Receita/Coxinha`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Peito de frango | 500 g | sim |  |
| Cebola | 1 un | sim |  |
| Dente de alho | 2 un | sim |  |
| Caldo do cozimento do frango | 1000 ml | sim |  |
| Farinha de trigo para a massa | 650 g | sim |  |
| Óleo | 2 colher de sopa | sim |  |
| Sal | 2 colher de chá | sim |  |
| Farinha de trigo para o recheio | 1 colher de sopa | sim |  |
| Salsinha picada | 2 colher de sopa | sim |  |
| Ovos para empanar | 2 un | sim |  |
| Farinha de rosca | 150 g | sim |  |
| Óleo para fritar | 1000 ml | não |  |

**Passos**

1. **Cozinhar o frango** _(timer: 25 min)_. Cozinhe o frango em água com a cebola, o alho e um pouco de sal. Reserve o caldo e desfie o frango.
2. **Fazer o recheio** _(timer: 8 min)_. Refogue o frango desfiado com um pouco de cebola, junte a farinha do recheio e meia xícara do caldo e mexa até engrossar. Misture a salsinha e deixe esfriar.
3. **Cozinhar a massa** _(timer: 4 min)_. Ferva o caldo com o óleo e o sal e despeje a farinha de uma vez, mexendo sem parar, até a massa soltar da panela. Se sobrar farinha, não precisa usar tudo.
4. **Sovar** _(timer: 5 min)_. Passe a massa para a bancada e sove ainda morna até ficar lisa.
5. **Modelar**. Abra um disco de massa na palma da mão, coloque o recheio, feche e dê o formato de gota.
6. **Empanar**. Passe cada coxinha nos ovos batidos e na farinha de rosca.
7. **Fritar** _(timer: 5 min)_. Frite poucas por vez em óleo quente, virando, até dourar. Escorra em papel toalha. Cuidado com respingos.

---

## 74. Empada de frango

- **Categoria:** Salgados (`salgados`)  
- **Nível:** Médio  
- **Tempo total:** 1 h 50 min  
- **Rendimento base:** 12 empadas  
- **Ícone:** `icones/empada-de-frango.svg` (Figma: `Receita/Empada de frango`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Farinha de trigo | 300 g | sim |  |
| Manteiga gelada | 150 g | sim |  |
| Gema | 1 un | sim |  |
| Ovo inteiro | 1 un | sim |  |
| Sal | 1 colher de chá | sim |  |
| Água gelada | 2 colher de sopa | sim |  |
| Peito de frango cozido e desfiado | 300 g | sim |  |
| Cebola | 0,5 un | sim |  |
| Leite | 200 ml | sim |  |
| Farinha de trigo para o creme | 1 colher de sopa | sim |  |
| Manteiga para o creme | 1 colher de sopa | sim |  |
| Gema para pincelar | 1 un | não |  |

**Passos**

1. **Fazer a massa**. Misture com as pontas dos dedos a farinha, a manteiga gelada e o sal, até virar uma farofa. Junte a gema, o ovo e a água e una sem sovar.
2. **Gelar** _(timer: 30 min)_. Embrulhe e leve à geladeira para a massa descansar.
3. **Fazer o recheio** _(timer: 8 min)_. Refogue a cebola na manteiga, junte a farinha e o leite aos poucos, mexendo até virar um creme. Misture o frango e tempere.
4. **Forrar**. Preaqueça o forno a 190 °C. Forre as forminhas com a massa, encha com o recheio e cubra com uma tampa de massa.
5. **Pincelar**. Pincele a gema por cima.
6. **Assar** _(timer: 30 min)_. Asse até dourar.

---

## 75. Esfiha aberta de carne

- **Categoria:** Salgados (`salgados`)  
- **Nível:** Médio  
- **Tempo total:** 2 h 30 min  
- **Rendimento base:** 16 esfihas  
- **Ícone:** `icones/esfiha-de-carne.svg` (Figma: `Receita/Esfiha aberta de carne`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Farinha de trigo | 500 g | sim |  |
| Água morna | 250 ml | sim |  |
| Fermento biológico seco | 7 g | sim |  |
| Açúcar | 1 colher de sopa | sim |  |
| Óleo | 3 colher de sopa | sim |  |
| Sal | 1 colher de chá | sim |  |
| Carne moída | 400 g | sim |  |
| Cebola | 1 un | sim |  |
| Tomate | 2 un | sim |  |
| Suco de limão | 2 colher de sopa | sim |  |
| Sal para o recheio | 1 colher de chá | sim |  |

**Passos**

1. **Fazer a massa** _(timer: 10 min)_. Misture a farinha, o fermento, o açúcar e o sal. Junte a água e o óleo e sove até ficar lisa.
2. **Fermentar** _(timer: 45 min)_. Cubra e deixe a massa crescer em lugar morno.
3. **Preparar o recheio**. Misture a carne crua com a cebola picada, o tomate sem sementes picado, o limão e o sal.
4. **Modelar**. Preaqueça o forno a 200 °C. Divida a massa em 16 bolinhas, abra em discos de 10 cm e coloque uma colherada de recheio em cada.
5. **Assar** _(timer: 20 min)_. Asse em assadeira untada, até dourar a borda e a carne cozinhar por completo.

---

## 76. Enroladinho de salsicha

- **Categoria:** Salgados (`salgados`)  
- **Nível:** Fácil  
- **Tempo total:** 1 h 40 min  
- **Rendimento base:** 20 enroladinhos  
- **Ícone:** `icones/enroladinho-de-salsicha.svg` (Figma: `Receita/Enroladinho de salsicha`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Farinha de trigo | 450 g | sim |  |
| Leite morno | 220 ml | sim |  |
| Ovo | 1 un | sim |  |
| Açúcar | 2 colher de sopa | sim |  |
| Manteiga | 30 g | sim |  |
| Fermento biológico seco | 7 g | sim |  |
| Sal | 1 colher de chá | sim |  |
| Salsicha | 10 un | sim |  |
| Gema para pincelar | 1 un | não |  |

**Passos**

1. **Fazer a massa** _(timer: 8 min)_. Misture todos os ingredientes da massa e sove até ficar lisa e macia.
2. **Fermentar** _(timer: 40 min)_. Cubra e deixe dobrar de volume.
3. **Cortar**. Abra a massa e corte em triângulos compridos. Corte as salsichas ao meio.
4. **Enrolar**. Coloque meia salsicha na base de cada triângulo e enrole até a ponta.
5. **Descansar** _(timer: 20 min)_. Arrume em uma assadeira e deixe crescer mais um pouco.
6. **Assar** _(timer: 22 min)_. Preaqueça o forno a 180 °C, pincele com a gema e asse até dourar.

---

## 77. Croquete de carne

- **Categoria:** Salgados (`salgados`)  
- **Nível:** Médio  
- **Tempo total:** 2 h 30 min  
- **Rendimento base:** 20 croquetes  
- **Ícone:** `icones/croquete-de-carne.svg` (Figma: `Receita/Croquete de carne`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Carne moída | 400 g | sim |  |
| Cebola | 1 un | sim |  |
| Dente de alho | 1 un | sim |  |
| Manteiga | 30 g | sim |  |
| Farinha de trigo | 50 g | sim |  |
| Leite | 400 ml | sim |  |
| Sal | 1 colher de chá | sim |  |
| Noz-moscada | 1 pitada | não |  |
| Ovos para empanar | 2 un | sim |  |
| Farinha de rosca | 150 g | sim |  |
| Óleo para fritar | 1000 ml | não |  |

**Passos**

1. **Refogar a carne** _(timer: 10 min)_. Refogue a cebola e o alho, junte a carne e cozinhe, mexendo, até secar e dourar.
2. **Fazer a massa** _(timer: 8 min)_. Derreta a manteiga, junte a farinha e depois o leite aos poucos. Mexa até virar um creme grosso, que solta do fundo.
3. **Misturar**. Junte a carne e tempere com sal e noz-moscada.
4. **Esfriar** _(timer: 60 min)_. Deixe a massa esfriar e firmar na geladeira.
5. **Modelar e empanar**. Faça rolinhos, passe nos ovos batidos e na farinha de rosca.
6. **Fritar** _(timer: 3 min)_. Frite poucos por vez em óleo quente, até dourar. Escorra em papel toalha.

---

## 78. Kibe assado

- **Categoria:** Salgados (`salgados`)  
- **Nível:** Fácil  
- **Tempo total:** 1 h 25 min  
- **Rendimento base:** 12 pedaços  
- **Ícone:** `icones/kibe-assado.svg` (Figma: `Receita/Kibe assado`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Trigo para quibe | 250 g | sim |  |
| Água morna | 500 ml | sim |  |
| Carne moída | 500 g | sim |  |
| Cebola | 1 un | sim |  |
| Hortelã picada | 3 colher de sopa | sim |  |
| Sal | 2 colher de chá | sim |  |
| Pimenta-do-reino | 1 pitada | não |  |
| Azeite | 4 colher de sopa | não |  |

**Passos**

1. **Hidratar o trigo** _(timer: 30 min)_. Cubra o trigo com a água morna e deixe hidratar.
2. **Escorrer**. Escorra e aperte o trigo com as mãos para tirar o excesso de água.
3. **Misturar**. Amasse o trigo com a carne, a cebola ralada, a hortelã, o sal e a pimenta, até virar uma massa lisa.
4. **Montar**. Preaqueça o forno a 180 °C. Espalhe a massa em uma forma untada, aperte e corte em losangos.
5. **Assar** _(timer: 40 min)_. Regue com azeite e asse até dourar.

---

## 79. Pastel assado de queijo

- **Categoria:** Salgados (`salgados`)  
- **Nível:** Fácil  
- **Tempo total:** 1 h  
- **Rendimento base:** 12 pastéis  
- **Ícone:** `icones/pastel-assado-de-queijo.svg` (Figma: `Receita/Pastel assado de queijo`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Farinha de trigo | 300 g | sim |  |
| Iogurte natural | 170 g | sim |  |
| Óleo | 3 colher de sopa | sim |  |
| Sal | 0,5 colher de chá | sim |  |
| Fermento químico | 1 colher de chá | sim |  |
| Queijo muçarela | 200 g | sim |  |
| Orégano | 1 colher de chá | não |  |
| Gema para pincelar | 1 un | não |  |

**Passos**

1. **Fazer a massa**. Misture a farinha, o sal e o fermento. Junte o iogurte e o óleo e sove até formar uma massa macia.
2. **Descansar** _(timer: 15 min)_. Cubra e deixe a massa descansar.
3. **Abrir**. Preaqueça o forno a 200 °C. Abra a massa fina e corte em discos ou retângulos.
4. **Rechear**. Coloque o queijo e o orégano no centro, feche e aperte as bordas com um garfo.
5. **Assar** _(timer: 20 min)_. Pincele a gema e asse até dourar.

---

## 80. Bolinho de arroz

- **Categoria:** Salgados (`salgados`)  
- **Nível:** Fácil  
- **Tempo total:** 40 min  
- **Rendimento base:** 20 bolinhos  
- **Ícone:** `icones/bolinho-de-arroz.svg` (Figma: `Receita/Bolinho de arroz`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Arroz cozido | 3 xícara | sim |  |
| Ovos | 2 un | sim |  |
| Farinha de trigo | 40 g | sim |  |
| Queijo ralado | 50 g | sim |  |
| Cebola ralada | 0,5 un | sim |  |
| Salsinha picada | 2 colher de sopa | sim |  |
| Sal | 1 colher de chá | sim |  |
| Óleo para fritar | 500 ml | não |  |

**Passos**

1. **Misturar**. Misture o arroz, os ovos, a farinha, o queijo, a cebola, a salsinha e o sal até a massa unir.
2. **Aquecer o óleo**. Aqueça o óleo em uma panela funda.
3. **Fritar** _(timer: 3 min)_. Com duas colheres, forme bolinhos e frite poucos por vez, virando, até dourar. Escorra em papel toalha.

---

## 81. Bolinho de bacalhau

- **Categoria:** Salgados (`salgados`)  
- **Nível:** Médio  
- **Tempo total:** 25 h 30 min  
- **Rendimento base:** 20 bolinhos  
- **Ícone:** `icones/bolinho-de-bacalhau.svg` (Figma: `Receita/Bolinho de bacalhau`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Bacalhau salgado | 400 g | sim |  |
| Batata | 400 g | sim |  |
| Cebola | 0,5 un | sim |  |
| Dente de alho | 1 un | sim |  |
| Ovos | 2 un | sim |  |
| Salsinha picada | 3 colher de sopa | sim |  |
| Azeite | 1 colher de sopa | sim |  |
| Pimenta-do-reino | 1 pitada | não |  |
| Óleo para fritar | 500 ml | não |  |

**Passos**

1. **Dessalgar** _(timer: 1440 min)_. Deixe o bacalhau na água na geladeira, trocando a água a cada 8 horas.
2. **Cozinhar** _(timer: 10 min)_. Cozinhe o bacalhau em água nova até soltar em lascas. Retire pele e espinhas e desfie.
3. **Cozinhar as batatas** _(timer: 20 min)_. Cozinhe as batatas e amasse ainda quentes.
4. **Misturar**. Refogue a cebola e o alho no azeite. Misture ao bacalhau, às batatas, aos ovos e à salsinha.
5. **Modelar**. Com duas colheres, forme os bolinhos.
6. **Fritar** _(timer: 3 min)_. Frite poucos por vez em óleo quente, até dourar.

---

## 82. Folhado de presunto e queijo

- **Categoria:** Salgados (`salgados`)  
- **Nível:** Fácil  
- **Tempo total:** 45 min  
- **Rendimento base:** 8 folhados  
- **Ícone:** `icones/folhado-de-presunto-e-queijo.svg` (Figma: `Receita/Folhado de presunto e queijo`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Massa folhada pronta | 300 g | sim |  |
| Presunto fatiado | 150 g | sim |  |
| Queijo muçarela | 150 g | sim |  |
| Gema para pincelar | 1 un | não |  |
| Orégano | 1 colher de chá | não |  |

**Passos**

1. **Preaquecer**. Ligue o forno a 200 °C. Deixe a massa folhada na temperatura ambiente para abrir sem rachar.
2. **Cortar**. Abra a massa e corte em 8 quadrados.
3. **Rechear**. Coloque presunto e queijo em metade de cada quadrado e dobre, formando triângulos. Feche as bordas com um garfo.
4. **Pincelar**. Pincele com a gema e polvilhe orégano.
5. **Assar** _(timer: 20 min)_. Asse até crescer e dourar.

---

## 83. Calzone de queijo

- **Categoria:** Salgados (`salgados`)  
- **Nível:** Médio  
- **Tempo total:** 2 h 10 min  
- **Rendimento base:** 4 calzones  
- **Ícone:** `icones/calzone-de-queijo.svg` (Figma: `Receita/Calzone de queijo`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Farinha de trigo | 400 g | sim |  |
| Água morna | 240 ml | sim |  |
| Fermento biológico seco | 5 g | sim |  |
| Açúcar | 1 colher de chá | sim |  |
| Sal | 1 colher de chá | sim |  |
| Azeite | 2 colher de sopa | sim |  |
| Queijo muçarela | 250 g | sim |  |
| Presunto picado | 100 g | sim |  |
| Molho de tomate | 4 colher de sopa | sim |  |
| Orégano | 1 colher de chá | não |  |

**Passos**

1. **Fazer a massa** _(timer: 10 min)_. Misture a farinha, o fermento, o açúcar e o sal. Junte a água e o azeite e sove até ficar lisa.
2. **Fermentar** _(timer: 60 min)_. Cubra e deixe a massa dobrar.
3. **Abrir**. Preaqueça o forno a 220 °C. Divida em 4 e abra cada parte em um disco.
4. **Rechear**. Espalhe molho em metade do disco, cubra com queijo, presunto e orégano. Dobre, feche as bordas e fure o topo.
5. **Assar** _(timer: 18 min)_. Pincele azeite e asse até dourar.

---

## 84. Mini pizza de pão sírio

- **Categoria:** Salgados (`salgados`)  
- **Nível:** Fácil  
- **Tempo total:** 20 min  
- **Rendimento base:** 4 mini pizzas  
- **Ícone:** `icones/mini-pizza-de-pao-sirio.svg` (Figma: `Receita/Mini pizza de pão sírio`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Pão sírio | 4 un | sim |  |
| Molho de tomate | 6 colher de sopa | sim |  |
| Queijo muçarela | 200 g | sim |  |
| Tomate | 1 un | sim |  |
| Orégano | 1 colher de chá | não |  |
| Azeite | 1 colher de sopa | não |  |

**Passos**

1. **Preaquecer**. Ligue o forno a 220 °C.
2. **Montar**. Arrume os pães em uma assadeira. Espalhe o molho, cubra com o queijo e as fatias de tomate.
3. **Assar** _(timer: 8 min)_. Asse até o queijo derreter e as bordas ficarem crocantes.
4. **Finalizar**. Polvilhe orégano e regue com azeite.

---

## 85. Caldo verde

- **Categoria:** Sopas e caldos (`sopas`)  
- **Nível:** Fácil  
- **Tempo total:** 50 min  
- **Rendimento base:** 6 porções  
- **Ícone:** `icones/caldo-verde.svg` (Figma: `Receita/Caldo verde`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Batata | 500 g | sim |  |
| Cebola | 1 un | sim |  |
| Dente de alho | 2 un | sim |  |
| Água | 1200 ml | sim |  |
| Couve fatiada fininha | 150 g | sim |  |
| Linguiça calabresa | 150 g | sim |  |
| Azeite | 3 colher de sopa | sim |  |
| Sal | 2 colher de chá | sim |  |

**Passos**

1. **Cozinhar a batata** _(timer: 20 min)_. Refogue a cebola e o alho no azeite. Junte as batatas em cubos, a água e o sal e cozinhe até amaciarem bem.
2. **Bater**. Bata a sopa no liquidificador, em partes, ou amasse na panela com um mixer, até ficar cremosa.
3. **Fritar a linguiça** _(timer: 5 min)_. Em uma frigideira, frite a linguiça em rodelas até dourar.
4. **Juntar a couve** _(timer: 5 min)_. Volte a sopa ao fogo, acrescente a couve e cozinhe só até ela murchar e continuar verde.
5. **Servir**. Sirva com a linguiça por cima e um fio de azeite.

---

## 86. Canja de galinha

- **Categoria:** Sopas e caldos (`sopas`)  
- **Nível:** Fácil  
- **Tempo total:** 1 h  
- **Rendimento base:** 6 porções  
- **Ícone:** `icones/canja-de-galinha.svg` (Figma: `Receita/Canja de galinha`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Coxa e sobrecoxa de frango | 600 g | sim |  |
| Arroz branco cru | 0,5 xícara | sim |  |
| Cenoura | 1 un | sim |  |
| Cebola | 1 un | sim |  |
| Dente de alho | 2 un | sim |  |
| Água | 2000 ml | sim |  |
| Limão | 1 un | sim |  |
| Salsinha picada | 2 colher de sopa | sim |  |
| Sal | 2 colher de chá | sim |  |

**Passos**

1. **Cozinhar o frango** _(timer: 30 min)_. Em uma panela, coloque o frango, a cebola, o alho, o sal e a água. Cozinhe em fogo médio, retirando a espuma que subir.
2. **Desfiar**. Retire o frango, tire pele e ossos e desfie a carne. Coe o caldo se quiser mais claro.
3. **Cozinhar o arroz** _(timer: 15 min)_. Volte o caldo ao fogo, junte o arroz lavado e a cenoura em cubos e cozinhe até amaciarem.
4. **Juntar o frango** _(timer: 5 min)_. Coloque o frango desfiado, acerte o sal e deixe ferver mais um pouco.
5. **Servir**. Sirva com salsinha e gotas de limão.

---

## 87. Sopa de legumes

- **Categoria:** Sopas e caldos (`sopas`)  
- **Nível:** Fácil  
- **Tempo total:** 45 min  
- **Rendimento base:** 4 porções  
- **Ícone:** `icones/sopa-de-legumes.svg` (Figma: `Receita/Sopa de legumes`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Batata | 2 un | sim |  |
| Cenoura | 2 un | sim |  |
| Abobrinha | 1 un | sim |  |
| Chuchu | 1 un | sim |  |
| Cebola | 1 un | sim |  |
| Dente de alho | 2 un | sim |  |
| Azeite | 2 colher de sopa | sim |  |
| Água | 1000 ml | sim |  |
| Sal | 2 colher de chá | sim |  |
| Cheiro-verde picado | 2 colher de sopa | não |  |

**Passos**

1. **Cortar**. Descasque e corte todos os legumes em cubos pequenos, de tamanho parecido.
2. **Refogar** _(timer: 3 min)_. Refogue a cebola e o alho no azeite até murchar.
3. **Cozinhar** _(timer: 25 min)_. Junte os legumes, o sal e a água. Quando ferver, abaixe o fogo e cozinhe com a panela meio tampada.
4. **Dar o ponto**. Amasse alguns pedaços na panela para engrossar o caldo. Prove e acerte o sal.
5. **Servir**. Finalize com o cheiro-verde.

---

## 88. Creme de abóbora

- **Categoria:** Sopas e caldos (`sopas`)  
- **Nível:** Fácil  
- **Tempo total:** 45 min  
- **Rendimento base:** 4 porções  
- **Ícone:** `icones/creme-de-abobora.svg` (Figma: `Receita/Creme de abóbora`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Abóbora cabotiá em cubos | 600 g | sim |  |
| Cebola | 1 un | sim |  |
| Dente de alho | 2 un | sim |  |
| Manteiga | 1 colher de sopa | sim |  |
| Água | 600 ml | sim |  |
| Gengibre ralado | 1 colher de chá | não |  |
| Sal | 1,5 colher de chá | sim |  |
| Noz-moscada | 1 pitada | não |  |

**Passos**

1. **Refogar** _(timer: 4 min)_. Derreta a manteiga e refogue a cebola, o alho e o gengibre até ficarem macios.
2. **Cozinhar a abóbora** _(timer: 25 min)_. Junte a abóbora, a água e o sal. Cozinhe tampado até a abóbora desmanchar ao toque do garfo.
3. **Bater**. Bata no liquidificador, em partes e com cuidado, pois o líquido está muito quente, ou use um mixer.
4. **Ajustar** _(timer: 5 min)_. Volte ao fogo e ajuste a espessura com um pouco de água. Tempere com a noz-moscada.

---

## 89. Caldo de feijão

- **Categoria:** Sopas e caldos (`sopas`)  
- **Nível:** Fácil  
- **Tempo total:** 35 min  
- **Rendimento base:** 4 porções  
- **Ícone:** `icones/caldo-de-feijao.svg` (Figma: `Receita/Caldo de feijão`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Feijão carioca cozido com caldo | 600 g | sim |  |
| Bacon em cubos | 80 g | sim |  |
| Cebola | 0,5 un | sim |  |
| Dente de alho | 2 un | sim |  |
| Água | 300 ml | sim |  |
| Cheiro-verde picado | 2 colher de sopa | não |  |
| Sal | 1 pitada | sim |  |

**Passos**

1. **Fritar o bacon** _(timer: 5 min)_. Frite o bacon em uma panela até soltar a gordura e dourar.
2. **Refogar** _(timer: 3 min)_. Junte a cebola e o alho e refogue até murchar.
3. **Cozinhar** _(timer: 15 min)_. Acrescente o feijão com o caldo e a água e deixe ferver em fogo baixo.
4. **Bater** _(timer: 5 min)_. Bata no liquidificador até ficar liso e volte à panela. Acerte o sal e o ponto, ralo ou grosso.
5. **Servir**. Sirva quente com cheiro-verde.

---

## 90. Sopa de lentilha

- **Categoria:** Sopas e caldos (`sopas`)  
- **Nível:** Fácil  
- **Tempo total:** 1 h  
- **Rendimento base:** 4 porções  
- **Ícone:** `icones/sopa-de-lentilha.svg` (Figma: `Receita/Sopa de lentilha`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Lentilha | 1 xícara | sim |  |
| Cenoura | 1 un | sim |  |
| Cebola | 1 un | sim |  |
| Dente de alho | 2 un | sim |  |
| Azeite | 2 colher de sopa | sim |  |
| Folha de louro | 1 un | sim |  |
| Água | 1200 ml | sim |  |
| Sal | 2 colher de chá | sim |  |
| Limão | 0,5 un | não |  |

**Passos**

1. **Lavar a lentilha**. Lave a lentilha em uma peneira e escolha, retirando pedrinhas.
2. **Refogar** _(timer: 4 min)_. Refogue a cebola, o alho e a cenoura picada no azeite.
3. **Cozinhar** _(timer: 35 min)_. Junte a lentilha, o louro e a água. Cozinhe com a panela meio tampada, até a lentilha ficar macia. Acrescente o sal no final.
4. **Dar o ponto**. Amasse parte da lentilha na panela para engrossar o caldo.
5. **Servir**. Sirva com gotas de limão.

---

## 91. Creme de milho

- **Categoria:** Sopas e caldos (`sopas`)  
- **Nível:** Fácil  
- **Tempo total:** 25 min  
- **Rendimento base:** 4 porções  
- **Ícone:** `icones/creme-de-milho.svg` (Figma: `Receita/Creme de milho`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Milho verde em lata | 2 un | sim |  |
| Leite | 400 ml | sim |  |
| Manteiga | 1 colher de sopa | sim |  |
| Cebola | 0,5 un | sim |  |
| Amido de milho | 1 colher de sopa | sim |  |
| Sal | 1 colher de chá | sim |  |

**Passos**

1. **Bater**. Bata no liquidificador o milho escorrido, o leite e a cebola.
2. **Coar**. Passe por uma peneira para uma textura mais lisa.
3. **Cozinhar** _(timer: 10 min)_. Em uma panela, derreta a manteiga, junte o creme e o amido dissolvido em um pouco de água fria. Mexa sem parar, em fogo médio, até engrossar.
4. **Temperar**. Acerte o sal e sirva quente.

---

## 92. Sopa de cebola gratinada

- **Categoria:** Sopas e caldos (`sopas`)  
- **Nível:** Médio  
- **Tempo total:** 1 h 30 min  
- **Rendimento base:** 4 porções  
- **Ícone:** `icones/sopa-de-cebola.svg` (Figma: `Receita/Sopa de cebola gratinada`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Cebola | 800 g | sim |  |
| Manteiga | 40 g | sim |  |
| Farinha de trigo | 1 colher de sopa | sim |  |
| Caldo de carne ou de legumes | 1000 ml | sim |  |
| Folha de louro | 1 un | sim |  |
| Pão francês | 4 un | sim |  |
| Queijo gruyère ou muçarela ralado | 120 g | sim |  |
| Sal | 1 colher de chá | sim |  |

**Passos**

1. **Caramelizar** _(timer: 40 min)_. Derreta a manteiga e cozinhe as cebolas fatiadas em fogo baixo, mexendo de vez em quando, até ficarem douradas e macias.
2. **Engrossar**. Junte a farinha e mexa por 1 minuto.
3. **Cozinhar o caldo** _(timer: 20 min)_. Adicione o caldo quente e o louro. Cozinhe em fogo baixo e acerte o sal.
4. **Montar**. Preaqueça o forno em modo grill. Divida a sopa em tigelas que vão ao forno, cubra com uma fatia de pão e o queijo.
5. **Gratinar** _(timer: 5 min)_. Leve ao forno até o queijo derreter e dourar. Cuidado com a tigela quente.

---

## 93. Caldo de galinha caseiro

- **Categoria:** Sopas e caldos (`sopas`)  
- **Nível:** Fácil  
- **Tempo total:** 2 h 10 min  
- **Rendimento base:** 8 xícaras  
- **Ícone:** `icones/caldo-de-galinha-caseiro.svg` (Figma: `Receita/Caldo de galinha caseiro`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Carcaça e pedaços de frango | 1000 g | sim |  |
| Cebola | 1 un | sim |  |
| Cenoura | 1 un | sim |  |
| Salsão | 1 un | sim |  |
| Folha de louro | 1 un | sim |  |
| Água | 3000 ml | sim |  |
| Sal | 2 colher de chá | sim |  |

**Passos**

1. **Começar a cozinhar**. Coloque tudo em uma panela grande com a água fria. Leve ao fogo.
2. **Retirar a espuma** _(timer: 10 min)_. Quando começar a ferver, retire a espuma com uma escumadeira e abaixe o fogo.
3. **Cozinhar devagar** _(timer: 90 min)_. Deixe cozinhar em fervura baixa, com a panela meio tampada. Não deixe ferver forte para o caldo ficar limpo.
4. **Coar**. Coe o caldo em uma peneira fina e descarte os sólidos. Desfie o frango, se quiser aproveitar.
5. **Guardar** _(timer: 20 min)_. Esfrie e guarde na geladeira por até 3 dias ou em porções no congelador.

---

## 94. Minestrone

- **Categoria:** Sopas e caldos (`sopas`)  
- **Nível:** Médio  
- **Tempo total:** 1 h  
- **Rendimento base:** 6 porções  
- **Ícone:** `icones/minestrone.svg` (Figma: `Receita/Minestrone`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Cenoura | 1 un | sim |  |
| Batata | 1 un | sim |  |
| Abobrinha | 1 un | sim |  |
| Cebola | 1 un | sim |  |
| Dente de alho | 2 un | sim |  |
| Feijão-branco cozido | 200 g | sim |  |
| Tomate pelado em lata | 400 g | sim |  |
| Macarrão pequeno | 80 g | sim |  |
| Azeite | 3 colher de sopa | sim |  |
| Água | 1200 ml | sim |  |
| Sal | 2 colher de chá | sim |  |
| Manjericão | 4 un | não |  |

**Passos**

1. **Cortar**. Corte todos os legumes em cubos pequenos.
2. **Refogar** _(timer: 5 min)_. Refogue a cebola, o alho e a cenoura no azeite.
3. **Cozinhar os legumes** _(timer: 20 min)_. Junte a batata, a abobrinha, os tomates amassados, a água e o sal. Cozinhe em fogo médio.
4. **Juntar feijão e massa** _(timer: 10 min)_. Acrescente o feijão e o macarrão e cozinhe até a massa ficar macia.
5. **Servir**. Finalize com manjericão rasgado e um fio de azeite.

---

## 95. Pão de forma caseiro

- **Categoria:** Pães (`paes`)  
- **Nível:** Médio  
- **Tempo total:** 3 h 20 min  
- **Rendimento base:** 16 fatias  
- **Ícone:** `icones/pao-de-forma-caseiro.svg` (Figma: `Receita/Pão de forma caseiro`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Farinha de trigo | 500 g | sim |  |
| Leite morno | 300 ml | sim |  |
| Açúcar | 2 colher de sopa | sim |  |
| Fermento biológico seco | 7 g | sim |  |
| Manteiga | 40 g | sim |  |
| Sal | 1,5 colher de chá | sim |  |

**Passos**

1. **Misturar**. Misture a farinha, o açúcar, o fermento e o sal. Junte o leite e a manteiga.
2. **Sovar** _(timer: 12 min)_. Sove até a massa ficar lisa, macia e soltar das mãos.
3. **Primeira fermentação** _(timer: 60 min)_. Cubra e deixe a massa dobrar de volume.
4. **Modelar**. Abra um retângulo, enrole como rocambole e coloque na forma de pão untada com a emenda para baixo.
5. **Segunda fermentação** _(timer: 40 min)_. Cubra e deixe crescer até passar um pouco da borda.
6. **Assar** _(timer: 35 min)_. Preaqueça o forno a 180 °C e asse até dourar e soar oco quando batido por baixo.
7. **Esfriar** _(timer: 20 min)_. Desenforme e deixe esfriar sobre uma grade antes de fatiar.

---

## 96. Pão sírio

- **Categoria:** Pães (`paes`)  
- **Nível:** Médio  
- **Tempo total:** 1 h 40 min  
- **Rendimento base:** 8 pães  
- **Ícone:** `icones/pao-sirio.svg` (Figma: `Receita/Pão sírio`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Farinha de trigo | 500 g | sim |  |
| Água morna | 300 ml | sim |  |
| Fermento biológico seco | 5 g | sim |  |
| Azeite | 2 colher de sopa | sim |  |
| Açúcar | 1 colher de chá | sim |  |
| Sal | 1 colher de chá | sim |  |

**Passos**

1. **Fazer a massa** _(timer: 8 min)_. Misture todos os ingredientes e sove até formar uma massa lisa.
2. **Fermentar** _(timer: 45 min)_. Cubra e deixe crescer até dobrar.
3. **Dividir** _(timer: 10 min)_. Divida em 8 bolas e deixe descansar cobertas.
4. **Abrir**. Abra cada bola em um disco de 3 mm, em bancada enfarinhada.
5. **Assar** _(timer: 5 min)_. Preaqueça o forno a 250 °C com uma assadeira dentro. Asse os discos poucos de cada vez, até inflarem e dourar de leve.

---

## 97. Pão de alho

- **Categoria:** Pães (`paes`)  
- **Nível:** Fácil  
- **Tempo total:** 25 min  
- **Rendimento base:** 6 porções  
- **Ícone:** `icones/pao-de-alho.svg` (Figma: `Receita/Pão de alho`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Pão francês | 6 un | sim |  |
| Manteiga | 80 g | sim |  |
| Dente de alho | 4 un | sim |  |
| Salsinha picada | 2 colher de sopa | sim |  |
| Queijo muçarela ralado | 100 g | não |  |
| Sal | 1 pitada | sim |  |

**Passos**

1. **Preaquecer**. Ligue o forno a 200 °C.
2. **Fazer a pasta**. Misture a manteiga em temperatura ambiente com o alho amassado, a salsinha e o sal.
3. **Rechear**. Corte os pães ao meio, sem separar, e espalhe a pasta por dentro. Coloque o queijo, se quiser.
4. **Assar** _(timer: 15 min)_. Embrulhe em papel alumínio e asse. Abra o papel nos minutos finais para dourar.

---

## 98. Bisnaguinha

- **Categoria:** Pães (`paes`)  
- **Nível:** Médio  
- **Tempo total:** 3 h 30 min  
- **Rendimento base:** 30 pãezinhos  
- **Ícone:** `icones/bisnaguinha.svg` (Figma: `Receita/Bisnaguinha`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Farinha de trigo | 500 g | sim |  |
| Leite morno | 200 ml | sim |  |
| Ovo | 1 un | sim |  |
| Açúcar | 50 g | sim |  |
| Manteiga | 50 g | sim |  |
| Fermento biológico seco | 7 g | sim |  |
| Sal | 1 colher de chá | sim |  |
| Gema para pincelar | 1 un | não |  |

**Passos**

1. **Misturar**. Misture a farinha, o açúcar, o fermento e o sal. Junte o leite, o ovo e a manteiga.
2. **Sovar** _(timer: 12 min)_. Sove até a massa ficar bem lisa e elástica.
3. **Fermentar** _(timer: 60 min)_. Cubra e deixe dobrar.
4. **Modelar**. Faça rolinhos finos, corte em pedaços de 6 cm e arrume em assadeira com espaço entre eles.
5. **Crescer** _(timer: 40 min)_. Cubra e deixe crescer de novo.
6. **Assar** _(timer: 18 min)_. Preaqueça o forno a 180 °C, pincele a gema e asse até dourar de leve.

---

## 99. Pão de iogurte

- **Categoria:** Pães (`paes`)  
- **Nível:** Fácil  
- **Tempo total:** 1 h 10 min  
- **Rendimento base:** 12 fatias  
- **Ícone:** `icones/pao-de-iogurte.svg` (Figma: `Receita/Pão de iogurte`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Farinha de trigo | 360 g | sim |  |
| Iogurte natural | 170 g | sim |  |
| Ovos | 2 un | sim |  |
| Açúcar | 2 colher de sopa | sim |  |
| Óleo | 60 ml | sim |  |
| Fermento químico | 1 colher de sopa | sim |  |
| Sal | 1 colher de chá | sim |  |

**Passos**

1. **Preaquecer**. Ligue o forno a 180 °C e unte uma forma de pão.
2. **Misturar**. Bata o iogurte, os ovos, o açúcar e o óleo. Junte a farinha e o sal e, por último, o fermento.
3. **Assar** _(timer: 40 min)_. Despeje na forma e asse até dourar e um palito sair limpo.
4. **Esfriar** _(timer: 10 min)_. Espere amornar antes de desenformar.

---

## 100. Pão de cebola

- **Categoria:** Pães (`paes`)  
- **Nível:** Médio  
- **Tempo total:** 2 h 30 min  
- **Rendimento base:** 10 pães  
- **Ícone:** `icones/pao-de-cebola.svg` (Figma: `Receita/Pão de cebola`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Farinha de trigo | 500 g | sim |  |
| Água morna | 280 ml | sim |  |
| Fermento biológico seco | 7 g | sim |  |
| Açúcar | 1 colher de sopa | sim |  |
| Azeite | 3 colher de sopa | sim |  |
| Sal | 1,5 colher de chá | sim |  |
| Cebola | 2 un | sim |  |
| Queijo parmesão ralado | 40 g | não |  |

**Passos**

1. **Caramelizar a cebola** _(timer: 15 min)_. Refogue a cebola picada no azeite, em fogo baixo, até dourar. Deixe esfriar.
2. **Fazer a massa** _(timer: 10 min)_. Misture a farinha, o fermento, o açúcar e o sal. Junte a água e sove até ficar lisa.
3. **Fermentar** _(timer: 50 min)_. Cubra e deixe a massa dobrar.
4. **Modelar**. Misture a cebola na massa, divida em 10 pães e coloque em uma assadeira.
5. **Crescer** _(timer: 30 min)_. Deixe crescer cobertos.
6. **Assar** _(timer: 25 min)_. Preaqueça o forno a 200 °C, polvilhe o parmesão e asse até dourar.

---

## 101. Pão de milho

- **Categoria:** Pães (`paes`)  
- **Nível:** Fácil  
- **Tempo total:** 1 h 5 min  
- **Rendimento base:** 12 fatias  
- **Ícone:** `icones/pao-de-milho.svg` (Figma: `Receita/Pão de milho`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Farinha de trigo | 200 g | sim |  |
| Fubá | 100 g | sim |  |
| Leite | 250 ml | sim |  |
| Ovos | 2 un | sim |  |
| Açúcar | 80 g | sim |  |
| Óleo | 60 ml | sim |  |
| Fermento químico | 1 colher de sopa | sim |  |
| Sal | 1 pitada | sim |  |

**Passos**

1. **Preaquecer**. Ligue o forno a 180 °C e unte uma forma de pão.
2. **Bater**. Bata o leite, os ovos, o açúcar e o óleo. Junte a farinha, o fubá e o sal.
3. **Fermento**. Misture o fermento delicadamente.
4. **Assar** _(timer: 40 min)_. Despeje na forma e asse até dourar e um palito sair limpo.

---

## 102. Torta de legumes

- **Categoria:** Tortas (`tortas`)  
- **Nível:** Fácil  
- **Tempo total:** 1 h 10 min  
- **Rendimento base:** 8 fatias  
- **Ícone:** `icones/torta-de-legumes.svg` (Figma: `Receita/Torta de legumes`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Farinha de trigo | 300 g | sim |  |
| Óleo | 100 ml | sim |  |
| Leite | 200 ml | sim |  |
| Ovos | 3 un | sim |  |
| Fermento químico | 1 colher de sopa | sim |  |
| Cenoura ralada | 1 un | sim |  |
| Brócolis picado cozido | 150 g | sim |  |
| Milho verde | 100 g | sim |  |
| Queijo muçarela ralado | 100 g | sim |  |
| Sal | 1,5 colher de chá | sim |  |

**Passos**

1. **Preaquecer**. Ligue o forno a 180 °C e unte uma forma de 25 cm.
2. **Bater a massa**. Bata no liquidificador o leite, o óleo, os ovos e o sal. Passe para uma tigela e misture a farinha.
3. **Rechear**. Junte a cenoura, o brócolis, o milho e o queijo à massa e misture com uma colher.
4. **Fermento**. Acrescente o fermento por último, mexendo de leve.
5. **Assar** _(timer: 40 min)_. Despeje na forma e asse até dourar e firmar no centro.

---

## 103. Torta de atum

- **Categoria:** Tortas (`tortas`)  
- **Nível:** Fácil  
- **Tempo total:** 1 h 10 min  
- **Rendimento base:** 8 fatias  
- **Ícone:** `icones/torta-de-atum.svg` (Figma: `Receita/Torta de atum`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Farinha de trigo | 300 g | sim |  |
| Leite | 250 ml | sim |  |
| Óleo | 100 ml | sim |  |
| Ovos | 3 un | sim |  |
| Fermento químico | 1 colher de sopa | sim |  |
| Atum em lata escorrido | 170 g | sim |  |
| Cebola | 0,5 un | sim |  |
| Tomate | 1 un | sim |  |
| Sal | 1 colher de chá | sim |  |
| Orégano | 1 colher de chá | não |  |

**Passos**

1. **Preaquecer**. Ligue o forno a 180 °C e unte uma forma de 25 cm.
2. **Bater a massa**. Bata o leite, o óleo, os ovos e o sal no liquidificador e misture à farinha.
3. **Fazer o recheio**. Misture o atum com a cebola picada, o tomate sem sementes picado e o orégano.
4. **Montar**. Coloque metade da massa na forma, espalhe o recheio e cubra com o resto. Misture o fermento na massa antes.
5. **Assar** _(timer: 40 min)_. Asse até dourar.

---

## 104. Torta de banana com canela

- **Categoria:** Tortas (`tortas`)  
- **Nível:** Fácil  
- **Tempo total:** 1 h 15 min  
- **Rendimento base:** 8 fatias  
- **Ícone:** `icones/torta-de-banana-com-canela.svg` (Figma: `Receita/Torta de banana com canela`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Farinha de trigo | 250 g | sim |  |
| Manteiga gelada | 125 g | sim |  |
| Açúcar | 2 colher de sopa | sim |  |
| Gema | 1 un | sim |  |
| Água gelada | 2 colher de sopa | sim |  |
| Banana-prata madura | 6 un | sim |  |
| Açúcar para a banana | 3 colher de sopa | sim |  |
| Canela em pó | 2 colher de chá | sim |  |

**Passos**

1. **Fazer a massa**. Misture a farinha, o açúcar e a manteiga gelada com as pontas dos dedos até virar uma farofa. Junte a gema e a água e una.
2. **Descansar** _(timer: 30 min)_. Forme um disco, embrulhe e leve à geladeira.
3. **Forrar**. Preaqueça o forno a 180 °C. Abra a massa e forre uma forma de fundo removível. Fure o fundo com um garfo.
4. **Pré-assar** _(timer: 15 min)_. Asse a massa até ficar levemente dourada.
5. **Rechear**. Misture as bananas em rodelas com o açúcar e a canela e distribua sobre a massa.
6. **Assar** _(timer: 25 min)_. Volte ao forno até as bananas ficarem macias e carameladas.

---

## 105. Torta holandesa

- **Categoria:** Tortas (`tortas`)  
- **Nível:** Médio  
- **Tempo total:** 6 h  
- **Rendimento base:** 12 fatias  
- **Ícone:** `icones/torta-holandesa.svg` (Figma: `Receita/Torta holandesa`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Biscoito maisena | 200 g | sim |  |
| Manteiga derretida | 100 g | sim |  |
| Leite condensado | 395 g | sim |  |
| Creme de leite | 400 g | sim |  |
| Leite | 500 ml | sim |  |
| Gemas | 3 un | sim |  |
| Amido de milho | 3 colher de sopa | sim |  |
| Chocolate meio amargo | 200 g | sim |  |
| Creme de leite para a cobertura | 200 g | sim |  |

**Passos**

1. **Fazer a base** _(timer: 15 min)_. Triture o biscoito, misture com a manteiga e forre o fundo de uma forma de fundo removível, apertando bem. Leve à geladeira.
2. **Fazer o creme** _(timer: 12 min)_. Cozinhe em fogo baixo o leite, o leite condensado, as gemas e o amido, mexendo sempre, até engrossar. Deixe esfriar e misture o creme de leite.
3. **Montar** _(timer: 180 min)_. Despeje o creme sobre a base e leve à geladeira.
4. **Fazer a cobertura** _(timer: 10 min)_. Derreta o chocolate com o creme de leite em banho-maria, mexendo até ficar liso. Espere amornar e espalhe por cima.
5. **Gelar** _(timer: 120 min)_. Deixe firmar antes de desenformar e cortar.

---

## 106. Cheesecake de goiabada

- **Categoria:** Tortas (`tortas`)  
- **Nível:** Médio  
- **Tempo total:** 7 h  
- **Rendimento base:** 12 fatias  
- **Ícone:** `icones/cheesecake-de-goiabada.svg` (Figma: `Receita/Cheesecake de goiabada`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Biscoito maisena | 200 g | sim |  |
| Manteiga derretida | 100 g | sim |  |
| Cream cheese | 500 g | sim |  |
| Açúcar | 150 g | sim |  |
| Ovos | 3 un | sim |  |
| Creme de leite | 200 g | sim |  |
| Goiabada | 250 g | sim |  |
| Água | 100 ml | sim |  |

**Passos**

1. **Fazer a base**. Triture o biscoito, misture com a manteiga e forre o fundo de uma forma de fundo removível.
2. **Pré-assar** _(timer: 10 min)_. Preaqueça o forno a 160 °C e asse a base por alguns minutos.
3. **Fazer o recheio**. Bata o cream cheese com o açúcar, junte os ovos um a um e, por fim, o creme de leite.
4. **Assar** _(timer: 50 min)_. Despeje sobre a base e asse em fogo baixo, até as bordas firmarem e o centro ainda tremer de leve.
5. **Esfriar** _(timer: 240 min)_. Desligue o forno, deixe a porta entreaberta e deixe esfriar. Depois leve à geladeira.
6. **Cobrir** _(timer: 10 min)_. Derreta a goiabada com a água em fogo baixo até virar uma calda. Deixe amornar e espalhe sobre o cheesecake gelado.

---

## 107. Torta de palmito

- **Categoria:** Tortas (`tortas`)  
- **Nível:** Fácil  
- **Tempo total:** 1 h 10 min  
- **Rendimento base:** 8 fatias  
- **Ícone:** `icones/torta-de-palmito.svg` (Figma: `Receita/Torta de palmito`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Farinha de trigo | 300 g | sim |  |
| Leite | 250 ml | sim |  |
| Óleo | 100 ml | sim |  |
| Ovos | 3 un | sim |  |
| Fermento químico | 1 colher de sopa | sim |  |
| Palmito picado | 300 g | sim |  |
| Cebola | 0,5 un | sim |  |
| Cheiro-verde picado | 2 colher de sopa | sim |  |
| Queijo muçarela ralado | 100 g | sim |  |
| Sal | 1 colher de chá | sim |  |

**Passos**

1. **Preaquecer**. Ligue o forno a 180 °C e unte uma forma de 25 cm.
2. **Fazer o recheio** _(timer: 5 min)_. Refogue a cebola, junte o palmito escorrido e o cheiro-verde e cozinhe por poucos minutos. Misture o queijo.
3. **Bater a massa**. Bata o leite, o óleo, os ovos e o sal no liquidificador e misture à farinha. Junte o fermento por último.
4. **Montar**. Coloque metade da massa na forma, espalhe o recheio e cubra com o resto.
5. **Assar** _(timer: 40 min)_. Asse até dourar.

---

## 108. Bolo de coco

- **Categoria:** Bolos (`bolos`)  
- **Nível:** Fácil  
- **Tempo total:** 1 h 5 min  
- **Rendimento base:** 12 fatias  
- **Ícone:** `icones/bolo-de-coco.svg` (Figma: `Receita/Bolo de coco`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Farinha de trigo | 300 g | sim |  |
| Açúcar | 200 g | sim |  |
| Ovos | 3 un | sim |  |
| Leite de coco | 200 ml | sim |  |
| Coco ralado | 50 g | sim |  |
| Óleo | 80 ml | sim |  |
| Fermento químico | 1 colher de sopa | sim |  |

**Passos**

1. **Preaquecer**. Ligue o forno a 180 °C e unte e enfarinhe uma forma de buraco central.
2. **Bater**. Bata no liquidificador os ovos, o açúcar, o óleo e o leite de coco.
3. **Misturar**. Passe para uma tigela e misture a farinha e o coco ralado. Junte o fermento por último.
4. **Assar** _(timer: 40 min)_. Despeje na forma e asse até dourar e um palito sair limpo.
5. **Esfriar** _(timer: 10 min)_. Espere amornar antes de desenformar.

---

## 109. Bolo de iogurte

- **Categoria:** Bolos (`bolos`)  
- **Nível:** Fácil  
- **Tempo total:** 55 min  
- **Rendimento base:** 12 fatias  
- **Ícone:** `icones/bolo-de-iogurte.svg` (Figma: `Receita/Bolo de iogurte`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Iogurte natural | 170 g | sim |  |
| Açúcar | 200 g | sim |  |
| Ovos | 3 un | sim |  |
| Óleo | 80 ml | sim |  |
| Farinha de trigo | 280 g | sim |  |
| Fermento químico | 1 colher de sopa | sim |  |
| Raspas de limão | 1 colher de chá | não |  |

**Passos**

1. **Preaquecer**. Ligue o forno a 180 °C e unte uma forma de buraco central.
2. **Bater**. Bata o iogurte, o açúcar, os ovos, o óleo e as raspas até ficar liso.
3. **Misturar**. Junte a farinha aos poucos e, por último, o fermento.
4. **Assar** _(timer: 35 min)_. Despeje na forma e asse até dourar e um palito sair limpo.

---

## 110. Bolo de maçã

- **Categoria:** Bolos (`bolos`)  
- **Nível:** Fácil  
- **Tempo total:** 1 h 10 min  
- **Rendimento base:** 12 fatias  
- **Ícone:** `icones/bolo-de-maca.svg` (Figma: `Receita/Bolo de maçã`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Maçã | 3 un | sim |  |
| Farinha de trigo | 300 g | sim |  |
| Açúcar | 180 g | sim |  |
| Ovos | 3 un | sim |  |
| Óleo | 100 ml | sim |  |
| Canela em pó | 2 colher de chá | sim |  |
| Fermento químico | 1 colher de sopa | sim |  |
| Açúcar com canela para polvilhar | 2 colher de sopa | não |  |

**Passos**

1. **Preaquecer**. Ligue o forno a 180 °C e unte uma forma de 22 cm.
2. **Cortar a maçã**. Descasque e corte as maçãs em cubos pequenos.
3. **Bater a massa**. Bata os ovos com o açúcar e o óleo. Junte a farinha e a canela. Misture o fermento.
4. **Montar**. Junte metade das maçãs à massa, despeje na forma e distribua o resto por cima.
5. **Assar** _(timer: 45 min)_. Polvilhe o açúcar com canela e asse até dourar.

---

## 111. Bolo de abacaxi invertido

- **Categoria:** Bolos (`bolos`)  
- **Nível:** Médio  
- **Tempo total:** 1 h 20 min  
- **Rendimento base:** 12 fatias  
- **Ícone:** `icones/bolo-de-abacaxi-invertido.svg` (Figma: `Receita/Bolo de abacaxi invertido`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Abacaxi em rodelas em calda | 8 un | sim |  |
| Açúcar para a calda | 100 g | sim |  |
| Manteiga para a calda | 30 g | sim |  |
| Farinha de trigo | 250 g | sim |  |
| Açúcar | 180 g | sim |  |
| Ovos | 3 un | sim |  |
| Manteiga | 100 g | sim |  |
| Leite | 120 ml | sim |  |
| Fermento químico | 1 colher de sopa | sim |  |

**Passos**

1. **Fazer a calda** _(timer: 5 min)_. Derreta a manteiga com o açúcar e uma colher de calda do abacaxi em fogo baixo até caramelizar. Despeje no fundo da forma.
2. **Arrumar**. Coloque as rodelas de abacaxi sobre a calda, bem juntas.
3. **Bater a massa**. Preaqueça o forno a 180 °C. Bata a manteiga com o açúcar, junte os ovos, a farinha alternando com o leite e o fermento.
4. **Assar** _(timer: 40 min)_. Despeje a massa sobre o abacaxi e asse até dourar.
5. **Desenformar** _(timer: 5 min)_. Espere 5 minutos e vire sobre um prato ainda morno, para a calda não grudar.

---

## 112. Bolo de milho cremoso

- **Categoria:** Bolos (`bolos`)  
- **Nível:** Fácil  
- **Tempo total:** 1 h 5 min  
- **Rendimento base:** 12 fatias  
- **Ícone:** `icones/bolo-de-milho-cremoso.svg` (Figma: `Receita/Bolo de milho cremoso`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Milho verde em lata | 1 un | sim |  |
| Leite | 200 ml | sim |  |
| Ovos | 3 un | sim |  |
| Açúcar | 180 g | sim |  |
| Óleo | 80 ml | sim |  |
| Fubá | 100 g | sim |  |
| Farinha de trigo | 60 g | sim |  |
| Fermento químico | 1 colher de sopa | sim |  |

**Passos**

1. **Preaquecer**. Ligue o forno a 180 °C e unte uma forma de buraco central.
2. **Bater**. Bata no liquidificador o milho com a água da lata, o leite, os ovos, o açúcar e o óleo.
3. **Misturar**. Junte o fubá e a farinha e bata mais um pouco. Acrescente o fermento mexendo à mão.
4. **Assar** _(timer: 45 min)_. Despeje na forma e asse até dourar e firmar.

---

## 113. Bolo de mandioca

- **Categoria:** Bolos (`bolos`)  
- **Nível:** Fácil  
- **Tempo total:** 1 h 10 min  
- **Rendimento base:** 12 fatias  
- **Ícone:** `icones/bolo-de-mandioca.svg` (Figma: `Receita/Bolo de mandioca`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Mandioca cozida | 500 g | sim |  |
| Leite de coco | 200 ml | sim |  |
| Coco ralado | 60 g | sim |  |
| Ovos | 3 un | sim |  |
| Açúcar | 200 g | sim |  |
| Manteiga | 60 g | sim |  |
| Fermento químico | 1 colher de sopa | sim |  |
| Farinha de trigo | 100 g | sim |  |

**Passos**

1. **Preaquecer**. Ligue o forno a 180 °C e unte uma forma de 22 cm.
2. **Bater**. Bata a mandioca cozida, sem o fio central, com o leite de coco, os ovos, o açúcar e a manteiga.
3. **Misturar**. Junte o coco ralado e a farinha. Misture o fermento por último.
4. **Assar** _(timer: 45 min)_. Despeje na forma e asse até dourar por cima e firmar.

---

## 114. Pão de ló

- **Categoria:** Bolos (`bolos`)  
- **Nível:** Médio  
- **Tempo total:** 55 min  
- **Rendimento base:** 10 fatias  
- **Ícone:** `icones/pao-de-lo.svg` (Figma: `Receita/Pão de ló`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Ovos | 6 un | sim |  |
| Açúcar | 180 g | sim |  |
| Farinha de trigo | 180 g | sim |  |
| Essência de baunilha | 1 colher de chá | sim |  |

**Passos**

1. **Preaquecer**. Ligue o forno a 180 °C e forre uma forma de 22 cm com papel manteiga, sem untar as laterais.
2. **Bater os ovos** _(timer: 12 min)_. Bata os ovos inteiros com o açúcar na batedeira, até triplicar de volume e formar uma fita ao levantar o batedor.
3. **Juntar a farinha**. Misture a baunilha e acrescente a farinha peneirada em 3 vezes, com movimentos suaves de baixo para cima, para não perder o ar.
4. **Assar** _(timer: 30 min)_. Despeje na forma e asse sem abrir o forno nos primeiros 20 minutos.
5. **Esfriar** _(timer: 10 min)_. Desenforme depois de amornar.

---

## 115. Bolo de café com canela

- **Categoria:** Bolos (`bolos`)  
- **Nível:** Fácil  
- **Tempo total:** 1 h  
- **Rendimento base:** 12 fatias  
- **Ícone:** `icones/bolo-de-cafe-com-canela.svg` (Figma: `Receita/Bolo de café com canela`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Farinha de trigo | 300 g | sim |  |
| Açúcar mascavo | 150 g | sim |  |
| Ovos | 3 un | sim |  |
| Óleo | 100 ml | sim |  |
| Café coado forte | 150 ml | sim |  |
| Canela em pó | 2 colher de chá | sim |  |
| Fermento químico | 1 colher de sopa | sim |  |

**Passos**

1. **Preaquecer**. Ligue o forno a 180 °C e unte uma forma de 22 cm.
2. **Bater**. Bata os ovos com o açúcar e o óleo até ficar fofo. Junte o café.
3. **Misturar**. Acrescente a farinha com a canela e, por último, o fermento.
4. **Assar** _(timer: 40 min)_. Despeje na forma e asse até um palito sair limpo.

---

## 116. Quindim

- **Categoria:** Doces (`doces`)  
- **Nível:** Médio  
- **Tempo total:** 2 h 10 min  
- **Rendimento base:** 12 quindins  
- **Ícone:** `icones/quindim.svg` (Figma: `Receita/Quindim`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Gemas | 10 un | sim |  |
| Açúcar | 200 g | sim |  |
| Coco ralado fresco ou seco | 100 g | sim |  |
| Manteiga | 1 colher de sopa | sim |  |
| Manteiga e açúcar para forminhas | 1 colher de sopa | não |  |

**Passos**

1. **Preaquecer**. Ligue o forno a 170 °C. Unte as forminhas com manteiga e polvilhe açúcar.
2. **Misturar**. Em uma tigela, misture com cuidado as gemas peneiradas, o açúcar, o coco e a manteiga derretida, sem bater, para não formar espuma.
3. **Descansar** _(timer: 20 min)_. Deixe a mistura repousar e retire as bolhas da superfície.
4. **Banho-maria**. Encha as forminhas e coloque em uma assadeira com água quente, até a metade da altura das forminhas.
5. **Assar** _(timer: 50 min)_. Asse em banho-maria até firmar e dourar a superfície.
6. **Esfriar** _(timer: 30 min)_. Deixe esfriar completamente antes de desenformar.

---

## 117. Cocada branca

- **Categoria:** Doces (`doces`)  
- **Nível:** Fácil  
- **Tempo total:** 50 min  
- **Rendimento base:** 20 cocadas  
- **Ícone:** `icones/cocada-branca.svg` (Figma: `Receita/Cocada branca`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Coco ralado fresco | 300 g | sim |  |
| Açúcar | 300 g | sim |  |
| Água | 250 ml | sim |  |
| Cravo | 2 un | não |  |

**Passos**

1. **Fazer a calda** _(timer: 8 min)_. Em uma panela, leve o açúcar e a água ao fogo e deixe ferver sem mexer, até formar uma calda rala.
2. **Juntar o coco**. Acrescente o coco e o cravo e mexa em fogo médio.
3. **Dar o ponto** _(timer: 20 min)_. Cozinhe, mexendo, até a mistura soltar do fundo da panela.
4. **Modelar** _(timer: 15 min)_. Com uma colher, ponha porções sobre uma superfície untada ou sobre papel. Deixe esfriar e firmar.

---

## 118. Arroz-doce

- **Categoria:** Doces (`doces`)  
- **Nível:** Fácil  
- **Tempo total:** 1 h  
- **Rendimento base:** 8 porções  
- **Ícone:** `icones/arroz-doce.svg` (Figma: `Receita/Arroz-doce`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Arroz branco | 1 xícara | sim |  |
| Água | 2 xícara | sim |  |
| Leite | 1000 ml | sim |  |
| Leite condensado | 395 g | sim |  |
| Açúcar | 3 colher de sopa | sim |  |
| Canela em pau | 1 un | sim |  |
| Canela em pó | 1 colher de chá | não |  |
| Cravo | 3 un | não |  |

**Passos**

1. **Cozinhar o arroz** _(timer: 15 min)_. Cozinhe o arroz na água com a canela em pau e o cravo até a água quase secar.
2. **Juntar o leite** _(timer: 30 min)_. Acrescente o leite e o açúcar e cozinhe em fogo baixo, mexendo de vez em quando, até o arroz ficar bem macio e o caldo engrossar.
3. **Adoçar** _(timer: 5 min)_. Junte o leite condensado e mexa por mais alguns minutos.
4. **Servir**. Retire a canela e o cravo. Sirva quente ou frio, com canela em pó por cima.

---

## 119. Mousse de chocolate

- **Categoria:** Doces (`doces`)  
- **Nível:** Médio  
- **Tempo total:** 4 h 10 min  
- **Rendimento base:** 6 taças  
- **Ícone:** `icones/mousse-de-chocolate.svg` (Figma: `Receita/Mousse de chocolate`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Chocolate meio amargo | 200 g | sim |  |
| Ovos | 4 un | sim |  |
| Açúcar | 3 colher de sopa | sim |  |
| Creme de leite fresco | 200 ml | sim |  |
| Manteiga | 1 colher de sopa | sim |  |

**Passos**

1. **Derreter** _(timer: 8 min)_. Derreta o chocolate com a manteiga em banho-maria. Deixe amornar.
2. **Separar os ovos**. Misture as gemas ao chocolate morno, uma de cada vez.
3. **Bater as claras** _(timer: 6 min)_. Bata as claras em neve, juntando o açúcar aos poucos, até formar picos firmes.
4. **Misturar**. Bata o creme de leite até começar a engrossar. Misture ao chocolate e depois acrescente as claras com movimentos suaves.
5. **Gelar** _(timer: 180 min)_. Divida em taças e leve à geladeira.

---

## 120. Pavê de bolacha

- **Categoria:** Doces (`doces`)  
- **Nível:** Fácil  
- **Tempo total:** 5 h  
- **Rendimento base:** 10 porções  
- **Ícone:** `icones/pave-de-bolacha.svg` (Figma: `Receita/Pavê de bolacha`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Bolacha maisena | 400 g | sim |  |
| Leite | 500 ml | sim |  |
| Leite condensado | 395 g | sim |  |
| Amido de milho | 2 colher de sopa | sim |  |
| Gemas | 2 un | sim |  |
| Creme de leite | 200 g | sim |  |
| Chocolate granulado | 3 colher de sopa | não |  |
| Leite para umedecer | 200 ml | sim |  |

**Passos**

1. **Fazer o creme** _(timer: 10 min)_. Cozinhe em fogo baixo o leite, o leite condensado, as gemas e o amido, mexendo sempre, até engrossar. Misture o creme de leite.
2. **Esfriar** _(timer: 15 min)_. Deixe o creme amornar.
3. **Montar**. Umedeça rapidamente as bolachas no leite e faça camadas de bolacha e creme, terminando com creme.
4. **Cobrir**. Espalhe o granulado por cima.
5. **Gelar** _(timer: 240 min)_. Leve à geladeira para firmar e ficar mole como um pavê.

---

## 121. Doce de leite caseiro

- **Categoria:** Doces (`doces`)  
- **Nível:** Fácil  
- **Tempo total:** 2 h 30 min  
- **Rendimento base:** 20 colheradas  
- **Ícone:** `icones/doce-de-leite-caseiro.svg` (Figma: `Receita/Doce de leite caseiro`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Leite | 1000 ml | sim |  |
| Açúcar | 300 g | sim |  |
| Bicarbonato de sódio | 1 pitada | sim |  |
| Essência de baunilha | 1 colher de chá | sim |  |

**Passos**

1. **Misturar**. Em uma panela de fundo grosso, misture o leite, o açúcar e o bicarbonato.
2. **Ferver** _(timer: 60 min)_. Leve ao fogo médio e mexa até o açúcar dissolver. Deixe ferver em fogo baixo, mexendo de vez em quando.
3. **Dar o ponto** _(timer: 50 min)_. Quando escurecer e engrossar, mexa sem parar até ver o fundo da panela ao passar a colher.
4. **Finalizar** _(timer: 30 min)_. Desligue, junte a baunilha e deixe esfriar antes de guardar. Ele engrossa ao esfriar.

---

## 122. Bolinho de chuva

- **Categoria:** Doces (`doces`)  
- **Nível:** Fácil  
- **Tempo total:** 30 min  
- **Rendimento base:** 30 bolinhos  
- **Ícone:** `icones/bolinho-de-chuva.svg` (Figma: `Receita/Bolinho de chuva`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Farinha de trigo | 250 g | sim |  |
| Leite | 150 ml | sim |  |
| Ovo | 1 un | sim |  |
| Açúcar | 3 colher de sopa | sim |  |
| Fermento químico | 1 colher de sopa | sim |  |
| Sal | 1 pitada | sim |  |
| Óleo para fritar | 700 ml | não |  |
| Açúcar com canela | 4 colher de sopa | não |  |

**Passos**

1. **Misturar**. Misture a farinha, o açúcar, o sal e o fermento. Junte o ovo e o leite e mexa até formar uma massa grossa e sem grumos.
2. **Aquecer o óleo**. Aqueça o óleo em fogo médio.
3. **Fritar** _(timer: 8 min)_. Com duas colheres, ponha pequenas porções de massa no óleo quente e frite, virando, até dourar. Escorra em papel toalha.
4. **Passar no açúcar**. Passe os bolinhos ainda quentes no açúcar com canela.

---

## 123. Churros caseiro

- **Categoria:** Doces (`doces`)  
- **Nível:** Médio  
- **Tempo total:** 1 h  
- **Rendimento base:** 16 churros  
- **Ícone:** `icones/churros-caseiro.svg` (Figma: `Receita/Churros caseiro`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Água | 250 ml | sim |  |
| Manteiga | 2 colher de sopa | sim |  |
| Açúcar | 1 colher de sopa | sim |  |
| Sal | 1 pitada | sim |  |
| Farinha de trigo | 200 g | sim |  |
| Ovo | 1 un | sim |  |
| Óleo para fritar | 800 ml | não |  |
| Açúcar com canela | 5 colher de sopa | não |  |
| Doce de leite | 200 g | não |  |

**Passos**

1. **Cozinhar a massa** _(timer: 4 min)_. Ferva a água com a manteiga, o açúcar e o sal. Junte a farinha de uma vez e mexa em fogo baixo até desgrudar do fundo.
2. **Esfriar e ovo** _(timer: 5 min)_. Deixe amornar e misture o ovo, até ficar lisa.
3. **Moldar**. Coloque a massa em um saco de confeitar com bico pitanga.
4. **Fritar** _(timer: 10 min)_. Esprema tiras de 12 cm direto no óleo quente e frite, virando, até dourar. Escorra em papel toalha.
5. **Finalizar**. Passe no açúcar com canela e recheie com doce de leite.

---

## 124. Pé de moleque

- **Categoria:** Doces (`doces`)  
- **Nível:** Médio  
- **Tempo total:** 50 min  
- **Rendimento base:** 20 pedaços  
- **Ícone:** `icones/pe-de-moleque.svg` (Figma: `Receita/Pé de moleque`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Amendoim torrado sem pele | 300 g | sim |  |
| Açúcar mascavo | 250 g | sim |  |
| Água | 100 ml | sim |  |
| Melado | 100 ml | sim |  |
| Manteiga | 1 colher de sopa | sim |  |

**Passos**

1. **Fazer a calda** _(timer: 10 min)_. Em uma panela, ferva o açúcar, a água e o melado, mexendo, até formar uma calda grossa.
2. **Fazer o ponto**. Pingue um pouco em água fria. Se formar uma bolinha firme, está no ponto.
3. **Juntar o amendoim**. Retire do fogo, junte o amendoim e a manteiga e misture rápido.
4. **Espalhar**. Despeje sobre uma superfície untada e alise com uma espátula.
5. **Esfriar e cortar** _(timer: 20 min)_. Corte em quadrados antes de endurecer por completo. Cuidado, a calda queima.

---

## 125. Paçoca caseira

- **Categoria:** Doces (`doces`)  
- **Nível:** Fácil  
- **Tempo total:** 20 min  
- **Rendimento base:** 20 paçocas  
- **Ícone:** `icones/pacoca.svg` (Figma: `Receita/Paçoca caseira`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Amendoim torrado sem pele | 300 g | sim |  |
| Açúcar | 100 g | sim |  |
| Farinha de mandioca | 60 g | sim |  |
| Sal | 1 pitada | sim |  |

**Passos**

1. **Triturar**. Bata o amendoim no processador, em pulsos curtos, até ficar em farelo. Pare antes de virar pasta.
2. **Misturar**. Junte o açúcar, a farinha e o sal e bata mais um pouco.
3. **Prensar**. Coloque em forminhas e aperte bem com uma colher ou prensa, até compactar.

---

## 126. Pudim de pão

- **Categoria:** Doces (`doces`)  
- **Nível:** Médio  
- **Tempo total:** 4 h 40 min  
- **Rendimento base:** 10 fatias  
- **Ícone:** `icones/pudim-de-pao.svg` (Figma: `Receita/Pudim de pão`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Pão francês amanhecido | 3 un | sim |  |
| Leite | 500 ml | sim |  |
| Leite condensado | 395 g | sim |  |
| Ovos | 3 un | sim |  |
| Açúcar para a calda | 150 g | sim |  |
| Canela em pó | 1 colher de chá | não |  |

**Passos**

1. **Fazer a calda** _(timer: 8 min)_. Derreta o açúcar em fogo baixo até virar um caramelo dourado. Despeje em uma forma de buraco central, espalhando.
2. **Hidratar o pão** _(timer: 15 min)_. Rasgue o pão em pedaços e deixe de molho no leite.
3. **Bater**. Bata no liquidificador o pão com o leite, o leite condensado, os ovos e a canela.
4. **Assar em banho-maria** _(timer: 60 min)_. Preaqueça o forno a 180 °C. Despeje na forma, cubra com papel alumínio e asse em banho-maria.
5. **Gelar** _(timer: 180 min)_. Espere esfriar, gele e só então desenforme.

---

## 127. Salada de frutas

- **Categoria:** Doces (`doces`)  
- **Nível:** Fácil  
- **Tempo total:** 20 min  
- **Rendimento base:** 6 porções  
- **Ícone:** `icones/salada-de-frutas.svg` (Figma: `Receita/Salada de frutas`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Maçã | 1 un | sim |  |
| Banana | 2 un | sim |  |
| Laranja | 2 un | sim |  |
| Mamão | 200 g | sim |  |
| Uvas | 100 g | sim |  |
| Morango | 100 g | sim |  |
| Suco de laranja | 200 ml | sim |  |
| Mel | 1 colher de sopa | não |  |

**Passos**

1. **Lavar**. Lave bem todas as frutas.
2. **Cortar**. Corte as frutas em cubos de tamanho parecido. Deixe a banana por último.
3. **Misturar**. Em uma tigela, misture as frutas ao suco de laranja, que evita escurecer, e ao mel.
4. **Gelar** _(timer: 20 min)_. Leve à geladeira até a hora de servir.

---

## 128. Granola caseira

- **Categoria:** Outros (`outros`)  
- **Nível:** Fácil  
- **Tempo total:** 45 min  
- **Rendimento base:** 10 porções  
- **Ícone:** `icones/granola-caseira.svg` (Figma: `Receita/Granola caseira`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Aveia em flocos grossos | 3 xícara | sim |  |
| Castanhas e nozes picadas | 1 xícara | sim |  |
| Mel | 4 colher de sopa | sim |  |
| Óleo de coco | 3 colher de sopa | sim | Óleo |
| Canela em pó | 1 colher de chá | sim |  |
| Uvas-passas | 0,5 xícara | não |  |

**Passos**

1. **Preaquecer**. Ligue o forno a 160 °C e forre uma assadeira com papel manteiga.
2. **Misturar**. Misture a aveia, as castanhas e a canela. Aqueça o mel com o óleo e junte aos secos, mexendo até umedecer tudo.
3. **Assar** _(timer: 30 min)_. Espalhe na assadeira e asse, mexendo na metade do tempo, até dourar.
4. **Esfriar** _(timer: 15 min)_. Deixe esfriar por completo para ficar crocante e só então misture as passas.

---

## 129. Molho branco

- **Categoria:** Outros (`outros`)  
- **Nível:** Fácil  
- **Tempo total:** 15 min  
- **Rendimento base:** 4 porções  
- **Ícone:** `icones/molho-branco.svg` (Figma: `Receita/Molho branco`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Manteiga | 2 colher de sopa | sim |  |
| Farinha de trigo | 2 colher de sopa | sim |  |
| Leite | 500 ml | sim |  |
| Sal | 1 colher de chá | sim |  |
| Noz-moscada | 1 pitada | não |  |

**Passos**

1. **Derreter**. Derreta a manteiga em uma panela em fogo baixo.
2. **Fazer o roux** _(timer: 2 min)_. Junte a farinha e mexa por 1 a 2 minutos, sem deixar escurecer.
3. **Juntar o leite**. Adicione o leite aos poucos, mexendo sempre com um fouet, para não empelotar.
4. **Engrossar** _(timer: 8 min)_. Cozinhe, mexendo, até o molho cobrir as costas da colher. Tempere com sal e noz-moscada.

---

## 130. Geleia de morango

- **Categoria:** Outros (`outros`)  
- **Nível:** Fácil  
- **Tempo total:** 1 h  
- **Rendimento base:** 8 porções  
- **Ícone:** `icones/geleia-de-morango.svg` (Figma: `Receita/Geleia de morango`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Morango | 500 g | sim |  |
| Açúcar | 250 g | sim |  |
| Suco de limão | 2 colher de sopa | sim |  |

**Passos**

1. **Preparar**. Lave, retire as folhas e corte os morangos em pedaços.
2. **Macerar** _(timer: 30 min)_. Misture os morangos com o açúcar e o limão e deixe soltar o suco.
3. **Cozinhar** _(timer: 25 min)_. Leve ao fogo baixo, mexendo de vez em quando, até engrossar e espumar.
4. **Testar**. Pingue um pouco em um pires gelado. Se a geleia não escorrer ao inclinar, está no ponto.
5. **Guardar**. Coloque ainda quente em um vidro esterilizado e feche. Depois de aberta, guarde na geladeira.

---

## 131. Pasta de amendoim

- **Categoria:** Outros (`outros`)  
- **Nível:** Fácil  
- **Tempo total:** 20 min  
- **Rendimento base:** 12 porções  
- **Ícone:** `icones/pasta-de-amendoim.svg` (Figma: `Receita/Pasta de amendoim`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Amendoim torrado sem pele | 400 g | sim |  |
| Óleo ou azeite | 1 colher de sopa | sim |  |
| Sal | 1 pitada | sim |  |
| Mel | 1 colher de sopa | não |  |

**Passos**

1. **Bater** _(timer: 12 min)_. Bata o amendoim no processador. Ele passa por farelo, bolinha e depois pasta. Pare e raspe as laterais algumas vezes.
2. **Temperar**. Junte o sal, o óleo e o mel, se quiser, e bata até ficar cremoso.
3. **Guardar**. Passe para um pote limpo e seco. Guarde na geladeira.

---

## 132. Manteiga caseira

- **Categoria:** Outros (`outros`)  
- **Nível:** Fácil  
- **Tempo total:** 30 min  
- **Rendimento base:** 200 g  
- **Ícone:** `icones/manteiga-caseira.svg` (Figma: `Receita/Manteiga caseira`)

**Ingredientes**

| Ingrediente | Quantidade | Escala | Substituto |
|---|---|---|---|
| Creme de leite fresco | 500 ml | sim |  |
| Sal | 1 pitada | não |  |
| Água gelada | 200 ml | não |  |

**Passos**

1. **Bater** _(timer: 10 min)_. Bata o creme de leite gelado na batedeira, em velocidade média, até passar por chantilly e começar a talhar.
2. **Separar** _(timer: 5 min)_. Continue batendo até a gordura se separar do soro, o líquido esbranquiçado.
3. **Escorrer**. Coe e reserve o soro. A massa que sobra é a manteiga.
4. **Lavar**. Lave a manteiga em água gelada, apertando com a espátula, até a água sair limpa. Isso ajuda a conservar.
5. **Salgar e guardar**. Misture o sal, modele e guarde na geladeira.
