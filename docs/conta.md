# Conta, perfil e sessão

## O que é a conta

Há dois modos, e o app escolhe um ao abrir (`criarAuthService`, em `criar-auth-service.ts`):

| | Conta local | Conta na nuvem |
| :-- | :-- | :-- |
| Quando | sem configuração do Firebase (sem `.env`) | com a configuração completa ([`nuvem.md`](nuvem.md)) |
| Quem confere a senha | o próprio aparelho (hash no SQLite) | Firebase Authentication |
| Recuperar a senha | não existe | link por e-mail |
| Internet | nunca | para cadastrar, entrar, recuperar ou trocar a senha e excluir a conta |

Na conta local e sem conta, as receitas ficam só no SQLite do aparelho: trocar de aparelho não as leva, e desinstalar o app as apaga (na conta local, apaga a conta também; no iOS, um backup do iCloud pode trazê-las de volta). Na conta na nuvem, elas [sincronizam](nuvem.md#sincronização): as receitas criadas, a lixeira, as exclusões definitivas e as salvas do catálogo sobem sozinhas ao abrir o app, ao voltar a ele e pouco depois de editar, e descem em outro aparelho com a mesma conta.

Tudo passa pela interface `AuthService` (`src/features/auth/auth-service.ts`): `cadastrar`, `entrar`, `sair`, `usuarioAtual`, `excluirConta`, `continuarSemConta`, `sessaoAtual`, `atualizarPerfil` e `alterarSenha`. As implementações são `criarAuthServiceLocal` e `criarAuthServiceNuvem`; só a da nuvem tem `recuperarSenha`, `reenviarVerificacaoDeEmail` e `emailVerificado`.

## Conta na nuvem

O serviço fala com o Firebase por uma interface pequena, `ProvedorDeLogin`, implementada em `firebase-login.ts` (nos testes, `testing/login-falso.ts`). Para cada conta existe um usuário no SQLite, ligado pelo `firebase_uid`, sem senha: `senha_hash` recebe o marcador `nuvem`, com que nenhuma senha confere.

- **Entrar** procura o usuário do aparelho pelo `uid` e cria se faltar. Uma conta local antiga com o mesmo e-mail **não** é ligada a ela.
- **Sessão offline:** ao abrir, o app confere com o Firebase (que restaura a pessoa do `AsyncStorage`) se ela continua logada. Sem internet, ou se o Firebase demorar mais de 4 s, vale a sessão do aparelho. Se ele disser que não há ninguém (conta apagada ou acesso revogado), o app volta ao login. Com o app aberto, isso é conferido antes de cada sincronização.
- **Sem internet**, cadastrar, entrar, recuperar ou trocar a senha mostram "Sem conexão. Tente de novo quando estiver online." e não gravam nada. Excluir a conta mostra "Para excluir a conta você precisa estar online, para apagar também os dados da nuvem." e não apaga nada. Editar o perfil funciona; o nome pode não chegar à nuvem.
- **Recuperar senha** responde sempre igual, exista ou não a conta.
- **Confirmação de e-mail:** o link vai no cadastro e não bloqueia nada. O perfil avisa enquanto não for confirmado e deixa reenviar.
- **Erros** do Firebase viram mensagens em português (`traduzir-erro-firebase.ts`). No log entra só o código (`auth/...`), nunca e-mail, senha ou `uid`.
- **Receitas do modo sem conta:** depois de entrar, se houver, o app pergunta "Levar suas receitas para a conta?". "Levar" passa para a conta as receitas (lixeira junto) e as salvas do catálogo; "Deixar só no aparelho" não muda nada. A resposta fica em `meta` (`nuvem.adocao.<id do usuário>`) e a pergunta não volta. A contagem é só das receitas fora da lixeira; o voltar do Android adia a pergunta para a próxima abertura.
- **Sair** não apaga receitas. **Excluir a conta** pede a senha e precisa de internet: apaga as receitas e as salvas no Firestore, o usuário no Firebase e depois a conta, as receitas e a foto no aparelho. Receitas já baixadas em outros aparelhos ficam neles. A ordem, as falhas e o que é apagado estão em [`nuvem.md`](nuvem.md#exclusão-da-conta).

### O que fica no aparelho e o que vai para o Firebase

Vai: e-mail, senha e nome (`displayName`) e, pela sincronização, as receitas e os slugs das salvas (lista completa em [`nuvem.md`](nuvem.md#o-que-sai-do-aparelho)). Fica só no aparelho: foto de perfil, controle de tentativas e a resposta sobre as receitas do modo sem conta. A sessão do Firebase (tokens) fica no `AsyncStorage`, que não é criptografado.

### Contas locais antigas

Com a nuvem configurada, as contas locais continuam no banco, com suas receitas, mas **não dá para entrar nelas**, e uma sessão aberta numa delas é encerrada. Nada é apagado nem migrado; sem a configuração, elas voltam a funcionar (e as da nuvem é que ficam de fora).

### Limitações

- Não dá para trocar o e-mail, não há login com Google ou Apple e a foto não vai para a nuvem.
- Vários aparelhos na mesma conta só foram testados com a nuvem de mentira.
- Se o usuário for apagado no Firebase e a limpeza no aparelho falhar em seguida, o app sai da conta, registra o erro e os dados locais ficam órfãos (invisíveis, sem serem apagados).

## Termos de uso e Política de privacidade

Os textos, a versão, a data, o e-mail de contato e as URLs públicas ficam em `src/features/legal/` (`termos.json`, `privacidade.json` e `meta.json`). As telas `/termos` e `/privacidade` e as páginas de `docs/` usam esses mesmos arquivos.

Para mudar um texto:

1. Edite o JSON.
2. Aumente `versao` e atualize `dataDeAtualizacao` em `meta.json`.
3. Rode `npm run gerar:legal` e inclua as páginas no commit. O `npm test` falha se elas ficarem para trás.

Ao criar a conta na nuvem, a versão aceita é anotada só no aparelho, em `meta` (`legal.aceite.<id do usuário>`), e apagada junto com a conta. Quem já tinha conta não é perguntado de novo quando a versão muda.

## Conta local

A conta local existe só neste aparelho e serve para organizar o caderno por pessoa. O link "Esqueci minha senha" explica que não há como recuperá-la e oferece criar outra. As seções "Senha", "Limites de segurança" e a regra de adoção em "Sem conta" falam dela.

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

5 erros seguidos bloqueiam aquele e-mail, exista ou não a conta. A espera cresce a cada rodada: 30 s, 1 min, 5 min, 15 min, e fica em 15 min. Passado o bloqueio, são mais 5 erros até o próximo. Um acerto zera tudo daquele e-mail. O mesmo limite vale para a senha pedida em "Alterar senha" e "Excluir conta". Na nuvem ele é conferido antes de chamar o Firebase (que tem o próprio limite) e conta só credencial recusada.

O estado fica no `expo-secure-store`, na chave `miolo.tentativas` (`login-attempts.ts` e `attempts-store.ts`), então fechar o app não zera. Guarda-se o e-mail em minúsculas, as falhas, a rodada e até quando está bloqueado, nunca a senha. Cabem no máximo 20 e-mails (menos se forem muito longos). Quando enche, sai primeiro um já liberado, o de menos rodadas e falhas e, no empate, o mais antigo, para que errar em e-mails inventados não apague a contagem de outro. Estado corrompido vale como "sem registro".

## Limites de segurança (leia antes de confiar)

A proteção é de conveniência, não forte:

- é uma conta local: não há servidor que confira a senha nem que limite tentativas de fora do app;
- SHA-256 repetido não é um algoritmo feito para senhas (como Argon2 ou bcrypt), e quem tiver acesso ao arquivo do banco pode tentar adivinhar senhas fracas offline;
- o banco não é criptografado: quem tem o aparelho desbloqueado e acesso aos arquivos do app pode ler ou apagar as receitas sem senha nenhuma;
- a espera entre tentativas segue o relógio do aparelho: **adiantar o relógio a burla**.

A senha nunca vai para log, para o estado persistido nem para o SQLite em texto. Só o id local do usuário vai para a sessão do app. Em produção, o registrador (`src/lib/log.ts`) imprime apenas o contexto e o nome/código do erro.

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

A proteção das rotas é do `Stack.Protected` em `src/app/_layout.tsx`: sem sessão só existem `login`, `cadastro` e, na nuvem, `recuperar-senha`; com sessão, só o resto. Sair apaga a sessão e **não apaga receitas**.

## Sem conta (RN08)

"Continuar sem conta" deixa usar o caderno sem cadastro. As receitas ficam com `usuario_id = 0`. O perfil mostra só o convite para entrar e o atalho da lixeira. Na conta local, quando a **primeira** conta do aparelho é criada, ela adota o que já existia com `usuario_id = 0` (receitas criadas e receitas do catálogo salvas), e as seguintes começam vazias. Na nuvem, nada é levado sem resposta (ver acima).

## Dados

Migração V3 (`SCHEMA_V3`, as anteriores não mudaram):

- `usuarios`: `id`, `nome`, `email` (único, sempre em minúsculas, garantido por `CHECK` e por índice), `senha_hash`, `sal`, `foto_uri`, `criado_em`;
- `recipes.usuario_id` (padrão 0), com índice em `(usuario_id, excluida_em)`;
- `receitas_salvas (usuario_id, receita_id, salva_em)`: quais receitas do catálogo cada conta salvou. Receitas do catálogo são de todos, então o "salvar" não pode morar na linha da receita. A migração copia o `salva_em` que já existia para `usuario_id = 0`.

Migração V5 (`SCHEMA_V5`): `usuarios.firebase_uid`, único quando preenchido. O índice único de `email` passa a valer só para contas locais (`firebase_uid IS NULL`), para uma conta da nuvem conviver com a local antiga de mesmo e-mail.

Excluir a conta (`excluirUsuario`) apaga, numa transação, as receitas do usuário (com ingredientes e passos, por `ON DELETE CASCADE`), a lixeira dele, as receitas salvas e a conta; depois o serviço apaga a foto do disco e a sessão.

## Foto de perfil

Só em "Editar perfil" > "Alterar foto". A permissão (galeria ou câmera) é pedida nesse momento e nunca antes. Se for negada, aparece uma explicação curta com atalho para as configurações. A imagem escolhida é copiada para `Paths.document/fotos-de-perfil` (`expo-file-system`) apenas quando se toca em "Salvar perfil", e o caminho vai para `usuarios.foto_uri`. Trocar ou remover a foto, ou excluir a conta, apaga o arquivo antigo.

## Como testar cada fluxo

`npm test` cobre validações, hash e re-hash, limite de tentativas, o `AuthService` (com SQLite real em memória) e os repositórios, inclusive a migração de um banco V2 com dados. Na tela:

1. **Cadastro:** abra o app sem sessão, toque em "Criar conta", deixe campos vazios (mensagem por campo), depois preencha tudo e marque os termos. Você cai na Estante, já logado.
2. **Sessão:** feche e abra o app: ele abre na Estante. Em Perfil > "Sair da conta" ele volta ao login e as receitas continuam lá quando você entra de novo.
3. **Login:** erre a senha 5 vezes seguidas; a quinta mostra a espera de 30 s, e mesmo a senha certa é recusada até passar o tempo, inclusive fechando e abrindo o app. Passado o tempo, mais 5 erros dão 60 s. Um e-mail sem conta se comporta igual.
4. **Sem conta:** no login, "Continuar sem conta"; a aba Perfil mostra um perfil sem dados de conta.
5. **Senha:** Perfil > "Alterar senha" com a atual errada (erro no campo) e depois certa.
6. **Foto:** Perfil > "Editar perfil" > "Alterar foto": escolha, negue a permissão (veja a explicação) e remova.
7. **Excluir conta:** Perfil > "Excluir conta", errar e acertar a senha; confira que entrar de novo com esse e-mail falha.
8. **Logs de produção:** `npx expo start --no-dev` não mostra logs no terminal; leia no aparelho com `adb logcat`.

A conta na nuvem é testada com um Firebase de mentira (`auth-service-nuvem.test.ts` e `exclusao-de-conta.test.ts`), e as regras do Firestore no emulador (`npm run test:regras`, ver [`nuvem.md`](nuvem.md#teste-automático)); `firebase-login.ts` não tem teste automático, então precisa do roteiro manual com um projeto real.

## Acessibilidade

- campos com rótulo, dica e `accessibilityHint` com o erro; mensagens de erro em região viva (`role="alert"`), com ícone além da cor;
- botões, links e o olho de mostrar senha com 44 px ou mais de área de toque e nome acessível ("Mostrar senha", "Voltar");
- o teclado não cobre os campos: as telas usam `KeyboardAvoidingView` com rolagem, e os modais com campo também;
- fontes escalam com o tamanho do sistema (exceto a inicial do avatar); cores do tema, com contraste de pelo menos 4,5:1 nos textos;
- a conferência com leitor de tela (TalkBack, VoiceOver) em aparelho real ainda não foi feita.
