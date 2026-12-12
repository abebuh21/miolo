# Conta, perfil e sessão

## O que é a conta

A conta do Miolo é **local**: existe só neste aparelho, dentro do banco SQLite. Não há servidor, nuvem nem sincronização. Ela serve para organizar o caderno por pessoa (cada conta enxerga só as próprias receitas), e não para guardar nada na internet. Por isso:

- não existe "recuperar senha por e-mail": o Miolo não consegue enviar e-mail. O link "Esqueci minha senha" explica isso e oferece criar uma conta nova;
- trocar de aparelho não leva a conta junto;
- apagar os dados do app, ou desinstalá-lo, apaga a conta e as receitas.

Tudo passa pela interface `AuthService` (`src/features/auth/auth-service.ts`): `cadastrar`, `entrar`, `sair`, `usuarioAtual`, `excluirConta` (mais `continuarSemConta`, `sessaoAtual`, `atualizarPerfil` e `alterarSenha`). A implementação local é `criarAuthServiceLocal`; uma conta em servidor poderia entrar no lugar sem mexer nas telas.

## Limites de segurança (leia antes de confiar)

A proteção é de conveniência, não forte:

- a senha nunca é guardada em texto puro: guarda-se `sha256$<iterações>$<hash>`, de SHA-256 repetido 3000 vezes sobre `sal + senha`, com um sal aleatório de 16 bytes por usuário (`password-hash.ts`, usando `expo-crypto`). O número de iterações vai no próprio hash, então dá para aumentá-lo depois;
- SHA-256 repetido não é um algoritmo feito para senhas (como Argon2 ou bcrypt), e quem tiver acesso ao arquivo do banco pode tentar adivinhar senhas fracas offline;
- quem tem o aparelho desbloqueado e acesso aos arquivos do app pode ler ou apagar as receitas sem senha nenhuma: o banco não é criptografado;
- o limite de tentativas (5 erros seguidos, 30 s de espera) vive na memória e zera ao fechar o app.

A senha nunca vai para log, para o estado persistido nem para o SQLite em texto. Só o id do usuário vai para a sessão.

## Sessão

A sessão é um JSON pequeno (`{ "tipo": "usuario", "usuarioId": 1 }` ou `{ "tipo": "visitante" }`) guardado no `expo-secure-store`, nunca no SQLite (`session-store.ts`). No navegador, usado só em desenvolvimento, não existe cofre e cai para o `localStorage`.

Ao abrir o app, `AuthProvider` lê a sessão. A splash só sai depois disso (`SinalDaSessao` e `useAppReady`), para abrir direto na tela certa:

| Sessão | Tela |
| :-- | :-- |
| conta válida | Estante |
| "Continuar sem conta" | Estante, sem perfil |
| nenhuma, ou conta que não existe mais | Login |

A proteção das rotas é do `Stack.Protected` em `src/app/_layout.tsx`: sem sessão só existem `login` e `cadastro`; com sessão, só o resto. Sair apaga a sessão e **não apaga receitas**.

## Sem conta (RN08)

"Continuar sem conta" deixa usar o caderno sem cadastro. As receitas ficam com `usuario_id = 0`. O perfil mostra só o convite para entrar e o atalho da lixeira. Quando a **primeira** conta do aparelho é criada, ela adota o que já existia com `usuario_id = 0` (receitas criadas e receitas do catálogo salvas). As contas seguintes começam vazias.

## Dados

Migração V3 (`SCHEMA_V3`, as anteriores não mudaram):

- `usuarios`: `id`, `nome`, `email` (único, sempre em minúsculas, garantido por `CHECK` e por índice), `senha_hash`, `sal`, `foto_uri`, `criado_em`;
- `recipes.usuario_id` (padrão 0), com índice em `(usuario_id, excluida_em)`;
- `receitas_salvas (usuario_id, receita_id, salva_em)`: quais receitas do catálogo cada conta salvou. Receitas do catálogo são de todos, então o "salvar" não pode morar na linha da receita. A migração copia o `salva_em` que já existia para `usuario_id = 0`.

Excluir a conta (`excluirUsuario`) apaga, numa transação, as receitas do usuário (com ingredientes e passos, por `ON DELETE CASCADE`), a lixeira dele, as receitas salvas e a conta; depois o serviço apaga a foto do disco e a sessão.

## Foto de perfil

Só em "Editar perfil" > "Alterar foto". A permissão (galeria ou câmera) é pedida nesse momento e nunca antes. Se for negada, aparece uma explicação curta com atalho para as configurações. A imagem escolhida é copiada para `Paths.document/fotos-de-perfil` (`expo-file-system`) apenas quando se toca em "Salvar perfil", e o caminho vai para `usuarios.foto_uri`. Trocar ou remover a foto, ou excluir a conta, apaga o arquivo antigo.

## Como testar cada fluxo

`npm test` cobre validações, hash, limite de tentativas, o `AuthService` (com SQLite real em memória) e os repositórios, inclusive a migração de um banco V2 com dados. Na tela:

1. **Cadastro:** abra o app sem sessão, toque em "Criar conta", deixe campos vazios (mensagem por campo), depois preencha tudo e marque os termos. Você cai na Estante, já logado.
2. **Sessão:** feche e abra o app: ele abre na Estante. Em Perfil > "Sair da conta" ele volta ao login e as receitas continuam lá quando você entra de novo.
3. **Login:** erre a senha 5 vezes seguidas; a quinta mostra a espera de 30 s, e mesmo a senha certa é recusada até passar o tempo.
4. **Sem conta:** no login, "Continuar sem conta"; o avatar abre um perfil sem dados de conta.
5. **Senha:** Perfil > "Alterar senha" com a atual errada (erro no campo) e depois certa.
6. **Foto:** Perfil > "Editar perfil" > "Alterar foto": escolha, negue a permissão (veja a explicação) e remova.
7. **Excluir conta:** Perfil > "Excluir conta", errar e acertar a senha; confira que entrar de novo com esse e-mail falha.

## Acessibilidade

- campos com rótulo, dica e `accessibilityHint` com o erro; mensagens de erro em região viva (`role="alert"`), com ícone além da cor;
- botões, links e o olho de mostrar senha com 44 px ou mais de área de toque e nome acessível ("Mostrar senha", "Voltar");
- o teclado não cobre os campos: as telas usam `KeyboardAvoidingView` com rolagem, e os modais com campo também;
- fontes escalam com o tamanho do sistema (exceto a inicial do avatar); cores do tema, com contraste de pelo menos 4,5:1 nos textos;
- a conferência com leitor de tela (TalkBack, VoiceOver) em aparelho real ainda não foi feita.
