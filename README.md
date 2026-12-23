# Miolo

Caderno de receitas offline-first para panificação e culinária caseira: escala de receitas, cálculo reverso pelo que você tem na despensa, guia de trocas e modo "Mão na Massa" com timers.

React Native + TypeScript + Expo (Expo Router), pensado para rodar no Expo Go. Só mobile (Android e iOS).

## Rodando

```bash
npm install
npx expo start
```

Abra com o app Expo Go (Android/iOS) lendo o QR code.

### Variáveis de ambiente (opcionais)

A conta na nuvem (ver `docs/nuvem.md`) usa um projeto do Firebase. Sem configuração, o app funciona normalmente, com conta só local. Para configurar, copie `.env.example` para `.env` e preencha as 6 variáveis `EXPO_PUBLIC_FIREBASE_*` com a configuração do app Web do console. O `.env` **nunca vai para o Git**. Depois de mudá-lo, rode `npx expo start --clear`.

## Scripts

| Comando | O que faz |
| :-- | :-- |
| `npm start` | Servidor de desenvolvimento |
| `npm run typecheck` | Checagem de tipos |
| `npm run lint` | ESLint |
| `npm test` | Testes unitários (Jest) |
| `npm run test:regras` | Testes das regras do Firestore no emulador (precisa de Java 21 ou mais novo) |
| `npm run icones` | Regenera os componentes das ilustrações de receitas e de trocas |
| `npm run logos` | Regenera os componentes da logo a partir de `assets/brand` |
| `npm run gerar:legal` | Regenera as páginas públicas dos Termos e da Política em `docs/` |

## Criar e editar receitas

O botão "+" abre o formulário de uma receita nova. O lápis, em Minhas Receitas, abre a edição, que existe só para as receitas criadas por você; é de lá que se move uma receita para a lixeira. Os detalhes do fluxo estão em `docs/rotas.md`.

## Fazer mais ou menos

Tocar numa receita abre a Bancada. Em "Quanto você quer fazer?", os botões − e + (ou o próprio número) mudam o rendimento, e os ingredientes são recalculados na hora. Em "Separe na bancada", dá para marcar o que já foi separado, com uma vibração leve a cada toque; as marcações duram enquanto o app estiver aberto. As regras de arredondamento e a tabela de equivalência de ovos estão em `docs/bancada.md`.

Também dá para fazer a conta ao contrário: toque na quantidade de um ingrediente, informe quanto você tem, e o app diz quanto da receita dá para fazer (cálculo reverso).

O seletor "Original | Medidas caseiras" troca gramas por xícaras e colheres, e a aba Calculadora converte medidas à parte. As regras, os números e a fonte das densidades estão em `docs/medidas.md`. A Bancada também lista o modo de preparo e mostra o card "Assistir ao vídeo" quando a receita tem link.

## Mão na massa

O botão "Mão na massa", no fim da Bancada, abre o preparo passo a passo na escala escolhida. Se ainda houver ingredientes sem marcar, um aviso mostra o que falta (até 3 nomes e "e mais N") e deixa escolher entre "Separar os itens" e "Começar assim mesmo"; com tudo marcado, vai direto. A tela fica ligada e nada avança sozinho. O "<" (ou o voltar do Android) minimiza o preparo e leva à Estante: ele continua em andamento, com um mini card acima da barra de abas, e dá para retomar de onde parou. O "X" encerra, depois de confirmar. Só há um preparo por vez, e ele só existe em memória: fechar o app o perde. Ao concluir o último passo, a tela "Receita pronta!" mostra o resumo. Estados e regras em `docs/preparo-ativo.md`. Passos com duração têm um timer com Play, Pause e Reiniciar, que avisa o fim com tela "Tempo!", vibração e uma notificação local (detalhes e como testar no Expo Go em `docs/timer.md`). A lógica pura está em `src/features/cook-mode`.

## Splash

Ao abrir o app (só na abertura a frio), a splash nativa mostra o mascote sobre o fundo Morango e, por cima dela, uma splash animada leva o mascote, o nome "Miolo" e o lema para o lugar. Ela dura cerca de 3 s, sai assim que as fontes e o banco estão prontos e nunca passa de 4 s. Com "reduzir movimento" ligado, mostra só o quadro final por um instante. Como funciona e como testar (banco lento, falha de fonte) está em `docs/splash.md`.

## Conta, perfil e lixeira

Com o Firebase configurado, a conta é **na nuvem**: e-mail e senha pelo Firebase Authentication, com recuperação de senha por e-mail e sessão que continua valendo sem internet. As receitas criadas, a lixeira e as salvas do catálogo sincronizam entre aparelhos sozinhas, ao abrir o app, ao voltar a ele e pouco depois de editar. Sem configuração, a conta é **local**: só existe neste aparelho e serve para organizar o caderno por pessoa. Nela a senha é guardada só como hash com sal, o que é uma proteção de conveniência e não uma defesa forte contra quem tem acesso aos arquivos do aparelho (o banco não é criptografado). Depois de 5 erros seguidos há uma espera, que cresce a cada rodada e não zera ao fechar o app (mudar o relógio do aparelho a burla). A sessão e as tentativas ficam no `expo-secure-store`. Dá para usar o app sem conta ("Continuar sem conta"); a primeira conta local criada adota as receitas que já existiam, e a da nuvem pergunta antes de levá-las. O perfil (aba Perfil, na barra) tem foto, nome, troca de senha, sair e excluir a conta, que apaga tudo o que é dela. Na nuvem, excluir precisa de internet: somem as receitas e as salvas no Firestore, o usuário no Firebase e os dados do aparelho em uso (outros aparelhos saem da conta e ficam com o que já tinham). Receitas criadas vão para a lixeira por 30 dias antes de sumirem de vez. Arquitetura, limites de segurança e como testar: `docs/conta.md` e `docs/lixeira.md`.

## Termos e Privacidade

Os textos abrem dentro do app, com ou sem conta, e têm páginas públicas: [Política de privacidade](https://abebuh21.github.io/miolo/privacidade/) e [Termos de uso](https://abebuh21.github.io/miolo/termos/). Como mudá-los está em `docs/conta.md`.

Para ligar o GitHub Pages (uma vez, à mão): no repositório, **Settings > Pages > Build and deployment > Source: Deploy from a branch**, escolha a branch `main` e a pasta `/docs` e salve. O arquivo `docs/.nojekyll` faz o Pages publicar os arquivos como estão, sem transformar os `.md` em páginas.

## Guia de trocas

A aba Trocas mostra o que usar quando falta um ingrediente, com busca e filtro por categoria. Como adicionar uma troca e o que o campo `origem` quer dizer estão em `docs/trocas.md`.

## Salvar receitas do catálogo

O marcador no card do catálogo salva a receita em Minhas Receitas, com o selo "Do catálogo", e um segundo toque a tira de lá. A receita original não muda. Ao tirar, o aviso oferece "Desfazer".

## Catálogo e ilustrações

O app vem com 132 receitas, em 10 categorias, em `src/data/catalogo.json` (versão legível em `docs/catalogo.md`). Para alterar uma delas, ver "Como alterar uma receita" em `docs/banco-de-dados.md`.

Cada receita tem uma ilustração em `assets/icons/receitas/<slug>.svg`. Os componentes em `src/features/recipes/icons` são gerados a partir desses arquivos: não os edite à mão. Depois de mudar um SVG, rode `npm run icones` (usa o SVGR via `npx`, então precisa de internet na primeira vez).

## Estrutura

- `src/app`: rotas (Expo Router). Ver `docs/rotas.md`
  - `(tabs)`: abas Estante (`index`), Trocas, Calculadora (o conversor de medidas) e Perfil
  - `receita/nova` e `receita/[id]/editar`: formulário de cadastro e edição
  - `receita/[id]`: a Bancada da receita
  - `receita/[id]/preparo` e `receita/[id]/pronta`: o modo Mão na massa e a tela final
  - `(auth)/login`, `(auth)/cadastro` e `(auth)/recuperar-senha`; `perfil/` (editar, senha); `lixeira`
- `src/components`: componentes compartilhados (barra de navegação, cabeçalho, estrutura de tela, campos e botões de formulário, modal de confirmação, folha de ações, aviso breve)
- `src/features`: uma pasta por área (recipes, calculator, measures, converter, bench, cook-mode, swaps, splash, auth, profile, trash). Em `recipes` ficam os tipos, as regras e os componentes da Estante e do formulário; em `calculator`, as funções puras de escala e formatação; em `measures`, as regras de conversão de medidas; em `converter`, a tela da Calculadora e as peças do conversor; em `bench`, a Bancada
- `src/db`: banco local (expo-sqlite). Ver `docs/banco-de-dados.md`
- `src/data`: o catálogo de receitas nativas
- `src/lib/firebase`: configuração e acesso ao Firebase, carregado só quando usado. Ver `docs/nuvem.md`
- `src/lib`: utilitários do app, como o registrador de erros (em produção, só o contexto e o nome do erro)
- `scripts`: utilitários, como o gerador das ilustrações
- `src/theme`: cores, tipografia, espaçamentos, raios e sombras do design system. As telas importam tudo de `@/theme`
- `docs/PRD.md`: requisitos (v1.5)
- `docs/medidas.md`, `docs/preparo-ativo.md`: regras das medidas caseiras e do preparo em andamento
- `docs/design`: a estrutura do protótipo no Figma

## Fluxo de trabalho

Branches curtas a partir de `main` (`feat/rf07-calculo-reverso`), PR com CI verde, issue ligada a um requisito do PRD (RF/RN).

## Contribuir, segurança e licença

Sugestões são bem-vindas por issue (ver `CONTRIBUTING.md`); vulnerabilidades, pelo relato privado descrito em `SECURITY.md`. O código é visível, mas com todos os direitos reservados (`LICENSE`); as licenças de terceiros estão em `docs/licencas.md`.

## Pendências importantes

- Confirmar a licença do desenho do nome "Miolo" (fonte Super Water, que o app não carrega) antes de um uso comercial. Ver `docs/licencas.md`.
- Conta na nuvem com Firebase, em etapas ([issue #31](https://github.com/abebuh21/miolo/issues/31)). As quatro etapas estão feitas (ver `docs/nuvem.md`).
- Os Termos de uso e a Política de Privacidade precisam de revisão de quem entende de direito digital antes de publicar o app nas lojas.
