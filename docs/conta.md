# Conta, perfil e sessão

## O que é a conta

A conta do Miolo é **local**: existe só neste aparelho, dentro do banco SQLite. Não há servidor, nuvem nem sincronização. Ela serve para organizar o caderno por pessoa (cada conta enxerga só as próprias receitas), e não para guardar nada na internet. Por isso:

- não existe "recuperar senha por e-mail": o Miolo não consegue enviar e-mail. O link "Esqueci minha senha" explica isso e oferece criar uma conta nova;
- trocar de aparelho não leva a conta junto;
- apagar os dados do app, ou desinstalá-lo, apaga a conta e as receitas (no iOS, um backup do iCloud pode trazê-las de volta).

Tudo passa pela interface `AuthService` (`src/features/auth/auth-service.ts`): `cadastrar`, `entrar`, `sair`, `usuarioAtual`, `excluirConta` (mais `continuarSemConta`, `sessaoAtual`, `atualizarPerfil` e `alterarSenha`). A implementação local é `criarAuthServiceLocal`; uma conta em servidor poderia entrar no lugar sem mexer nas telas.

## Senha

A senha nunca é guardada em texto puro: guarda-se `sha256$<iterações>$<hash>`, de SHA-256 repetido sobre `sal + senha`, com um sal aleatório de 16 bytes por usuário (`password-hash.ts`, usando `expo-crypto`).

- **Iterações:** hashes novos usam `ITERACOES_ATUAIS` (10000). Para mudar o custo, mude só essa constante.
- **Re-hash no login:** quem entra com um hash de menos iterações (as contas antigas usam 3000) ganha um hash novo, com sal novo, logo depois de a senha conferir, sem aviso. Se a gravação falhar, o login vale e o erro é registrado. Senha errada nunca regrava. Baixar a constante não regrava quem já tem mais.
- **Teto:** um hash guardado com mais de `MAX_ITERACOES` (100000), menos de 1 ou um número não inteiro é recusado sem calcular nada, para um banco adulterado não travar o app.
- **E-mail que não existe:** o login confere a senha contra uma credencial de mentira (constante em `auth-service.ts`, com as iterações atuais) e descarta o resultado, para demorar o mesmo que uma senha errada. Enquanto uma conta antiga não entrar de novo, o hash dela é mais barato e a diferença de tempo existe.
- **Cadastro:** o aviso "Já existe uma conta com esse e-mail" continua. Sem um servidor que responda por e-mail não dá para escondê-lo.

### Calibrar as iterações

Em desenvolvimento, cada conta de senha no aparelho vai para o terminal do `npx expo start`, por exemplo `conferirSenha (10000 iterações): <tempo> ms`. Crie uma conta, saia e entre, e leia o valor de `conferirSenha`. A meta é o login levar até uns 500 ms num Android mediano. O modo de desenvolvimento é mais lento que o app publicado.

## Limite de tentativas

5 erros seguidos bloqueiam aquele e-mail, exista ou não a conta. A espera cresce a cada rodada: 30 s, 1 min, 5 min, 15 min, e fica em 15 min. Passado o bloqueio, são mais 5 erros até o próximo. Um acerto zera tudo daquele e-mail. O mesmo limite vale para a senha pedida em "Alterar senha" e "Excluir conta".

O estado fica no `expo-secure-store`, na chave `miolo.tentativas` (`login-attempts.ts` e `attempts-store.ts`), então fechar o app não zera. Guarda-se o e-mail em minúsculas, as falhas, a rodada e até quando está bloqueado, nunca a senha. Cabem no máximo 20 e-mails (menos se forem muito longos). Quando enche, sai primeiro um já liberado, o de menos rodadas e falhas e, no empate, o mais antigo, para que errar em e-mails inventados não apague a contagem de outro. Estado corrompido vale como "sem registro".

## Limites de segurança (leia antes de confiar)

A proteção é de conveniência, não forte:

- é uma conta local: não há servidor que confira a senha nem que limite tentativas de fora do app;
- SHA-256 repetido não é um algoritmo feito para senhas (como Argon2 ou bcrypt), e quem tiver acesso ao arquivo do banco pode tentar adivinhar senhas fracas offline;
- o banco não é criptografado: quem tem o aparelho desbloqueado e acesso aos arquivos do app pode ler ou apagar as receitas sem senha nenhuma;
- a espera entre tentativas segue o relógio do aparelho: **adiantar o relógio a burla**.

A senha nunca vai para log, para o estado persistido nem para o SQLite em texto. Só o id do usuário vai para a sessão. Em produção, o registrador (`src/lib/log.ts`) imprime apenas o contexto e o nome/código do erro.

## Backup e plataformas

- **Android:** `android.allowBackup: false` em `app.json`, então o banco não vai para o backup do Google. Só vale no app compilado; o Expo Go tem a configuração dele.
- **iOS:** o SDK 58 do Expo não tem opção para tirar o banco SQLite do backup do iCloud sem código nativo próprio, então **o banco entra no backup do iCloud**, se o aparelho fizer backup.
- **iOS, desinstalação:** o que está no cofre (sessão e tentativas) pode sobreviver a desinstalar e reinstalar o app. Uma sessão de conta que não existe mais é descartada.
- **Só mobile:** o app é para Android e iOS (`platforms` em `app.json`). Não há versão web.

## Sessão

A sessão é um JSON pequeno (`{ "tipo": "usuario", "usuarioId": 1 }` ou `{ "tipo": "visitante" }`) guardado no `expo-secure-store`, nunca no SQLite (`session-store.ts`).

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

`npm test` cobre validações, hash e re-hash, limite de tentativas, o `AuthService` (com SQLite real em memória) e os repositórios, inclusive a migração de um banco V2 com dados. Na tela:

1. **Cadastro:** abra o app sem sessão, toque em "Criar conta", deixe campos vazios (mensagem por campo), depois preencha tudo e marque os termos. Você cai na Estante, já logado.
2. **Sessão:** feche e abra o app: ele abre na Estante. Em Perfil > "Sair da conta" ele volta ao login e as receitas continuam lá quando você entra de novo.
3. **Login:** erre a senha 5 vezes seguidas; a quinta mostra a espera de 30 s, e mesmo a senha certa é recusada até passar o tempo, inclusive fechando e abrindo o app. Passado o tempo, mais 5 erros dão 60 s. Um e-mail sem conta se comporta igual.
4. **Sem conta:** no login, "Continuar sem conta"; o avatar abre um perfil sem dados de conta.
5. **Senha:** Perfil > "Alterar senha" com a atual errada (erro no campo) e depois certa.
6. **Foto:** Perfil > "Editar perfil" > "Alterar foto": escolha, negue a permissão (veja a explicação) e remova.
7. **Excluir conta:** Perfil > "Excluir conta", errar e acertar a senha; confira que entrar de novo com esse e-mail falha.
8. **Logs de produção:** `npx expo start --no-dev` não mostra logs no terminal; leia no aparelho com `adb logcat`.

## Acessibilidade

- campos com rótulo, dica e `accessibilityHint` com o erro; mensagens de erro em região viva (`role="alert"`), com ícone além da cor;
- botões, links e o olho de mostrar senha com 44 px ou mais de área de toque e nome acessível ("Mostrar senha", "Voltar");
- o teclado não cobre os campos: as telas usam `KeyboardAvoidingView` com rolagem, e os modais com campo também;
- fontes escalam com o tamanho do sistema (exceto a inicial do avatar); cores do tema, com contraste de pelo menos 4,5:1 nos textos;
- a conferência com leitor de tela (TalkBack, VoiceOver) em aparelho real ainda não foi feita.
