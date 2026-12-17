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
| `/calculadora` | `(tabs)/calculadora.tsx` | Calculadora. **Provisória** (só um aviso de "em construção") até a issue #47 trazer o conversor |
| `/perfil` | `(tabs)/perfil.tsx` | Perfil, uma aba da barra; sem conta mostra só o convite e a lixeira |
| `/perfil/editar` | `perfil/editar.tsx` | Nome e foto (só com conta) |
| `/perfil/senha` | `perfil/senha.tsx` | Alterar senha (só com conta) |
| `/lixeira` | `lixeira.tsx` | Lixeira (ver `lixeira.md`) |
| `/termos` | `termos.tsx` | Termos de uso (com ou sem sessão) |
| `/privacidade` | `privacidade.tsx` | Política de privacidade (com ou sem sessão) |

## A barra de abas

A barra tem quatro abas e o "+" no centro: Estante, Trocas, (+), Calculadora e Perfil. Não há rótulo visível: cada aba é um ícone de 26 px, e a ativa tem o ícone em creme e um pontinho embaixo. O nome continua em `accessibilityLabel`, com o papel de aba e o estado "selecionada". A barra some com o teclado aberto, e o "+" leva a `/receita/nova`.

Só as quatro rotas de `(tabs)` mostram a barra. Editar perfil, Alterar senha, Lixeira, Termos, Privacidade, a Bancada, o formulário e o preparo são telas de pilha por cima das abas e **não** têm a barra. Isso é provisório: o protótipo ainda não decide (issue #56). O Perfil, por ser uma aba, não tem botão "Voltar"; o avatar saiu do cabeçalho da Estante.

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

`/receita/[id]/preparo` recebe `id` e `quantidade` (sem ela, vale o rendimento base). Não há volta por gesto no iOS; o botão voltar do Android e o X pedem confirmação antes de sair, e a saída volta à Bancada com a mesma `quantidade`. Concluir o último passo troca a rota por `/receita/[id]/pronta`, que recebe os mesmos parâmetros. Nada do preparo é gravado.
