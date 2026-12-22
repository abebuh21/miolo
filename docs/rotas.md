# Rotas

Navegação com Expo Router: cada arquivo em `src/app` é uma tela.

| Rota | Arquivo | Situação |
| :-- | :-- | :-- |
| `/` | `(tabs)/index.tsx` | Estante: catálogo e Minhas Receitas |
| `/trocas` | `(tabs)/trocas.tsx` | Guia de trocas (ver `trocas.md`) |
| `/receita/nova` | `receita/nova.tsx` | Formulário de cadastro |
| `/receita/[id]` | `receita/[id]/index.tsx` | Bancada |
| `/receita/[id]/editar` | `receita/[id]/editar.tsx` | Formulário de edição |
| `/receita/[id]/preparo` | `receita/[id]/preparo.tsx` | Mão na massa (tela cheia, sem abas) |
| `/receita/[id]/pronta` | `receita/[id]/pronta.tsx` | Receita pronta |
| `/login` | `(auth)/login.tsx` | Entrar (só sem sessão) |
| `/cadastro` | `(auth)/cadastro.tsx` | Criar conta (só sem sessão) |
| `/recuperar-senha` | `(auth)/recuperar-senha.tsx` | Recuperar senha por e-mail (só sem sessão e com a conta na nuvem) |
| `/calculadora` | `(tabs)/calculadora.tsx` | Calculadora: conversor de medidas (ver "A Calculadora" e `medidas.md`) |
| `/perfil` | `(tabs)/perfil.tsx` | Perfil, uma aba da barra; sem conta mostra só o convite e a lixeira |
| `/perfil/editar` | `perfil/editar.tsx` | Nome e foto (só com conta) |
| `/perfil/senha` | `perfil/senha.tsx` | Alterar senha (só com conta) |
| `/lixeira` | `lixeira.tsx` | Lixeira (ver `lixeira.md`) |
| `/termos` | `termos.tsx` | Termos de uso (com ou sem sessão) |
| `/privacidade` | `privacidade.tsx` | Política de privacidade (com ou sem sessão) |

## A barra de abas

A barra tem quatro abas e o "+" no centro: Estante, Trocas, (+), Calculadora e Perfil. Não há rótulo visível: cada aba é um ícone de 26 px, e a ativa tem o ícone em creme e um pontinho embaixo. O nome continua em `accessibilityLabel`, com o papel de aba e o estado "selecionada". A barra some com o teclado aberto, e o "+" leva a `/receita/nova`. A barra flutua sobre o fim das telas (posição absoluta): o que ela não cobre, como os cantos arredondados, deixa o conteúdo aparecer, e cada aba reserva o espaço dela no fim da rolagem com `useTabBarHeight` (`src/components/use-tab-bar-height.ts`), que lê a altura que a própria barra informa.

Com o preparo minimizado, um card flutua logo acima da barra, só na Estante, no Guia de trocas e na Calculadora (ver "O preparo em andamento"). Ele entra na altura que a barra informa, então as listas já reservam o espaço dele no fim da rolagem, qualquer que seja o tamanho da fonte.

Só as quatro rotas de `(tabs)` mostram a barra. Editar perfil, Alterar senha, Lixeira, Termos, Privacidade, a Bancada, o formulário e o preparo são telas de pilha por cima das abas e **não** têm a barra. O protótipo decidiu assim (issue #56): as telas de pilha continuam com "Voltar" e sem a barra. O Perfil, por ser uma aba, não tem botão "Voltar"; o avatar saiu do cabeçalho da Estante.

## A Calculadora

A aba é o conversor de medidas ("Sem medidor? A gente te ajuda!"). O arquivo da rota só renderiza `CalculatorScreen`, de `src/features/converter/`; as regras de conta e de texto vêm de `src/features/measures/` e estão em [`medidas.md`](medidas.md).

- **Estado inicial:** Óleo vegetal, 100, ml. A tela não grava nada e não lembra o último ingrediente nem a última unidade: ao reabrir o app, volta ao padrão. Trocar de aba não zera o que foi digitado enquanto a tela está montada.
- **Ingrediente:** o cartão abre uma folha de baixo com busca (sem acento, sem diferenciar maiúsculas, também pelos apelidos). A lista é a da tabela de densidades; ingrediente digitado à mão não aparece, porque sem densidade não há peso.
- **Valor:** teclado decimal, vírgula ou ponto, até 8 caracteres. Vazio mostra traços; zero, negativo ou texto inválido mostram traços e "Digite um valor maior que zero.".
- **Unidades:** g, ml, xícara, col. sopa e col. chá, num carrossel com degradê no fim. A quarta caixa é "Peso" quando a entrada é volume e "Volume" quando é peso.
- **Referência rápida:** o peso de 1 xícara de quatro ingredientes, lido da mesma tabela.
- **Leitor de tela:** as caixas são uma região viva com uma frase só, anunciada quando a pessoa para de digitar.
- **Reuso:** `QuantityCard` e `ResultCard` têm a versão `plano` (sem cartão e, no resultado, sem o título "EQUIVALE A"), e o chip de escolha é o `Chip` (`src/components/chip.tsx`); a gaveta do Mão na massa monta o conversor com essas peças e os ingredientes da receita (ver `docs/timer.md`).

O grupo `(auth)` não aparece na URL. As rotas são protegidas por `Stack.Protected` em `src/app/_layout.tsx`: sem sessão (conta ou "Continuar sem conta") só `login` e `cadastro` existem; com sessão, só o resto, e `perfil/editar` e `perfil/senha` exigem conta. `termos` e `privacidade` ficam fora das proteções e são declaradas por último, para não virarem a tela inicial. Ao criar uma sessão ou sair, o roteador leva para a tela certa sozinho. Detalhes em `conta.md`.

`/?aba=minhas` abre a Estante em Minhas Receitas, sem filtro. O formulário volta por aí depois de salvar ou de mover uma receita para a lixeira.

## Salvar e tirar do caderno

Na Estante, o marcador salva uma receita do catálogo em Minhas Receitas ou a tira de lá. Só receitas do catálogo têm o marcador; as criadas por você saem apenas pela lixeira.

- o botão do card fica desabilitado enquanto a operação roda;
- um aviso confirma o que foi feito e é lido pelo leitor de tela;
- ao tirar, o aviso traz "Desfazer" por alguns segundos, que devolve a receita à mesma posição da lista;
- se o banco falhar, uma mensagem aparece e o botão continua como estava.

## Criar uma receita

Abre pelo botão "+" e pelos botões "Criar minha receita". Salvar grava com origem `usuario` e leva para Minhas Receitas.

## Editar uma receita

Abre pelo lápis, que existe apenas nas receitas criadas pelo usuário (RN04). Como a rota também pode ser aberta por um link direto, a tela confere a receita antes de mostrar o formulário e recusa, com uma mensagem e um botão de voltar:

- receita do catálogo;
- id que não existe;
- receita que está na lixeira.

Na edição há ainda "Mover para a lixeira", que pede confirmação (RN05) e, depois, mostra um aviso com "Desfazer".

## O formulário

As duas rotas usam o mesmo componente, em `src/features/recipes/components/RecipeForm`. É uma rolagem só, com as três etapas do RF03 num seletor fixo no topo: tocar rola até a seção, e rolar destaca a seção visível.

O estado e as regras ficam em funções puras, em `src/features/recipes/form-state.ts`:

- os campos são guardados como texto e só viram número na hora de salvar. "1,5" e "1.5" valem o mesmo; "1.500" vale mil e quinhentos;
- quantidade de ingrediente em branco significa "a gosto"; minutos e segundos em branco significam "sem timer";
- o ícone escolhido define a categoria (RN06);
- o último ingrediente e o último passo não podem ser removidos (RN07);
- a validação é a mesma do banco (`validation.ts`), com cada mensagem ligada ao seu campo.

Os passos se reordenam arrastando a alça. Para leitor de tela e teclado, tocar na alça mostra os botões "Mover para cima" e "Mover para baixo", que também existem como ações de acessibilidade.

Sair com alterações não salvas, pelo botão de fechar, pelo gesto ou pelo botão voltar do sistema, pede confirmação.

## A Bancada

`/receita/[id]` abre ao tocar em um card da Estante. O parâmetro opcional `quantidade` define o rendimento inicial. O lápis, no topo, existe apenas nas receitas criadas pelo usuário. Uma receita inexistente ou na lixeira mostra uma mensagem com um botão de voltar. Detalhes em `docs/bancada.md`.

`/receita/[id]/preparo` recebe `id` e `quantidade` (sem ela, vale o rendimento base). Não há volta por gesto no iOS. Concluir o último passo troca a rota por `/receita/[id]/pronta`, que recebe os mesmos parâmetros e leva `duracaoSeg`. Nada do preparo é gravado.

## O preparo em andamento

Os estados e as transições completos estão em [`preparo-ativo.md`](preparo-ativo.md). Resumo das rotas:

O preparo existe fora da tela (`src/features/cook-mode/active-prep.ts`), então sair da rota não o descarta. No topo da tela há dois botões:

| Ação | O que faz |
| :-- | :-- |
| "<" (Minimizar preparo) | Minimiza e leva à Estante (`router.dismissTo('/')`), sem confirmar. O timer e a notificação continuam |
| Voltar do Android | O mesmo que o "<" |
| "X" (Encerrar preparo) | Pede confirmação ("Sair do preparo?"). Confirmando, encerra, cancela os avisos e volta à Bancada com a mesma `quantidade` |
| Mini card | Abre `/receita/[id]/preparo` com o `id` e a `quantidade` do preparo, no passo em que ele estava |
| "Mão na massa" da mesma receita | Retoma o preparo, com a escala que ele já tinha. Sem preparo, começa um novo |
| "Mão na massa" de outra receita | Não começa: abre o modal "Já tem um preparo em andamento", com "Voltar ao preparo" e "Encerrar e começar este" |
| Botão da calculadora | Abre a gaveta do conversor, sem sair da rota nem mexer no preparo |

Só existe um preparo por vez. Ele termina com o "X" confirmado, ao concluir o último passo, ao sair da conta ou excluí-la e quando a receita é editada, apagada ou vai para a lixeira. Os estados, as transições e o que é guardado estão em [`preparo-ativo.md`](preparo-ativo.md); o timer, em [`timer.md`](timer.md).
