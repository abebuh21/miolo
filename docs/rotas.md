# Rotas

Navegação com Expo Router: cada arquivo em `src/app` é uma tela.

| Rota | Arquivo | Situação |
| :-- | :-- | :-- |
| `/` | `(tabs)/index.tsx` | Estante: catálogo e Minhas Receitas |
| `/trocas` | `(tabs)/trocas.tsx` | Guia de trocas (ver `trocas.md`) |
| `/calculadora` | `(tabs)/calculadora.tsx` | **Planejado (#47):** aba Calculadora, o conversor de medidas (ver [`medidas.md`](medidas.md)) |
| `/perfil` | `(tabs)/perfil` | **Planejado (#46):** o Perfil vira aba da navbar (hoje é a rota `perfil/index.tsx`, abaixo) |
| `/receita/nova` | `receita/nova.tsx` | Formulário de cadastro |
| `/receita/[id]` | `receita/[id]/index.tsx` | Bancada |
| `/receita/[id]/editar` | `receita/[id]/editar.tsx` | Formulário de edição |
| `/receita/[id]/preparo` | `receita/[id]/preparo.tsx` | Mão na massa (tela cheia, sem abas) |
| `/receita/[id]/pronta` | `receita/[id]/pronta.tsx` | Receita pronta |
| `/login` | `(auth)/login.tsx` | Entrar (só sem sessão) |
| `/cadastro` | `(auth)/cadastro.tsx` | Criar conta (só sem sessão) |
| `/perfil` | `perfil/index.tsx` | Perfil; sem conta mostra só o convite e a lixeira |
| `/perfil/editar` | `perfil/editar.tsx` | Nome e foto (só com conta) |
| `/perfil/senha` | `perfil/senha.tsx` | Alterar senha (só com conta) |
| `/lixeira` | `lixeira.tsx` | Lixeira (ver `lixeira.md`) |
| `/termos` | `termos.tsx` | Termos de uso (com ou sem sessão) |
| `/privacidade` | `privacidade.tsx` | Política de privacidade (com ou sem sessão) |

## Navbar de quatro abas (planejado, #46)

A barra passa a ter o "+" no centro e quatro abas: Estante, Trocas, Calculadora e Perfil, sem rótulos visíveis. O avatar sai do cabeçalho, o Perfil deixa de ter o botão "Voltar" e Editar perfil e Alterar senha abrem por cima. Se a barra aparece em Editar perfil, Alterar senha, Lixeira, Termos e Privacidade, e no Perfil sem conta, é a definir (#46). Hoje existem só as abas `index` e `trocas`.

## Preparo em andamento (planejado, #51 a #54)

* **Modal do preparo:** "Já tem um preparo em andamento" abre ao tentar começar outra receita (#53), sobre a tela atual, sem rota própria. Quando exatamente abre é a definir (#53).
* **Gaveta da calculadora:** abre no Mão na massa pelo botão da barra de baixo, por cima de `/receita/[id]/preparo`, e não é uma rota (#54).
* **Minimizar:** "<" no Mão na massa volta para a tela de onde a pessoa veio, e o mini card (#52) fica acima da navbar. Hoje a saída pelo X ou pelo voltar do Android descarta o preparo, como descrito abaixo. Estados e transições em [`preparo-ativo.md`](preparo-ativo.md).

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

`/receita/[id]/preparo` recebe `id` e `quantidade` (sem ela, vale o rendimento base). Não há volta por gesto no iOS; o botão voltar do Android e o X pedem confirmação antes de sair, e a saída volta à Bancada com a mesma `quantidade`. Concluir o último passo troca a rota por `/receita/[id]/pronta`, que recebe os mesmos parâmetros. Nada do preparo é gravado. **Planejado (v1.5):** "<" passa a minimizar o preparo e só o X encerra (ver [`preparo-ativo.md`](preparo-ativo.md)).
