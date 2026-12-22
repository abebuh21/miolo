# Conta na nuvem

Desenho da conta na nuvem com Firebase ([issue #31](https://github.com/abebuh21/miolo/issues/31)). Vai em 4 etapas: **1. base sem rede** (feita), **2. login** (feita), **3. sincronização** (feita), **4. fechamento** (feita: a exclusão da conta apaga os dados na nuvem e as regras têm teste automático; os [Termos e a Política](conta.md#termos-de-uso-e-política-de-privacidade) vieram depois). Com configuração, a conta é a do Firebase Authentication (ver [`conta.md`](conta.md)); as receitas e as salvas de quem está logado [sincronizam](#sincronização) com o Firestore. Sem conta, sem configuração ou com conta local, nada sai do aparelho.

## Decisões

- Firebase no plano Spark, com Authentication (e-mail e senha) e Firestore, pelo SDK web (roda no Expo Go).
- O SQLite continua sendo a base do app. Tudo funciona offline e sem conta.
- Na nuvem, os dados são separados por usuário. Ninguém lê nem escreve fora do próprio `uid`.
- Receitas do catálogo não sobem: vêm dentro do app. Sobem as criadas pela pessoa (inclusive as da lixeira) e os slugs do catálogo que ela salvou.
- A foto de perfil fica só no aparelho nesta versão.
- A chave do Firebase que vai no app é pública por desenho. Quem protege os dados são as [regras do Firestore](../firestore.rules).
- Sem variáveis de ambiente, o app funciona como se o Firebase não existisse.

## Configuração

Copie `.env.example` para `.env` e preencha com a configuração do app Web do console. O `.env` está no `.gitignore` e nunca vai para o Git. Depois de mudá-lo, reinicie com `npx expo start --clear`: os valores entram no pacote na hora de montá-lo.

`src/lib/firebase/`:

| Arquivo | O que faz |
| :-- | :-- |
| `config.ts` | Lê as variáveis. `nuvemDisponivel()` diz se há configuração completa (`apiKey`, `authDomain`, `projectId`, `appId`) |
| `cliente.ts` | `obterApp()`, `obterAuth()` e `obterFirestore()`, que carregam o SDK só na primeira chamada. Sem configuração, lançam `NuvemIndisponivelErro`. A sessão do Auth fica no `AsyncStorage`. O Firestore não guarda cache em disco, detecta quando precisa de long polling e não escreve no console (o log do SDK leva o `uid`) |
| `tipos.d.ts` | Declara `getReactNativePersistence`, que falta nos tipos do SDK |

### Versão do SDK

O app usa o `firebase` 12. O 13 pede Node 24, e o CI usa o 22. O `package.json` fixa o `@grpc/grpc-js` em `~1.14.7` (`overrides`) porque a versão que o 12 puxa tem uma falha conhecida que reprovaria o `npm audit` do CI. Esse pacote só é usado pela versão Node do SDK e não vai no app. Ao atualizar o `firebase`, remova o `overrides`.

O `overrides` também fixa o `plist` em `^6.0.1`: as versões antigas têm uma falha de recursão, e ele só roda nas ferramentas de build do Expo (config plugins), não no app. O `domutils` (via `react-native-svg`) também tem alertas, mas a versão corrigida quebra o `css-select`; por isso o CI roda `scripts/auditoria.mjs`, que tolera só esses alertas, com motivo e data de revisão (28/02/2027). Passada a data, o CI volta a falhar até alguém rever.

## Modelo de dados no Firestore

```text
usuarios/{uid}                      salvas, atualizadoEm
usuarios/{uid}/receitas/{uuid}      uma receita criada pela pessoa, ou a marca de que foi apagada
```

### `usuarios/{uid}`

| Campo | Tipo | No aparelho |
| :-- | :-- | :-- |
| `salvas` | lista de slugs (até 200, cada um até 80 caracteres) | `receitas_salvas` + `recipes.slug` |
| `atualizadoEm` | texto ISO | `meta`, chave `salvas.atualizada.<usuario_id>` |

### `usuarios/{uid}/receitas/{uuid}`

| Campo | Tipo e limite | Coluna local |
| :-- | :-- | :-- |
| `uuid` | texto, igual ao id do documento | `recipes.uuid` |
| `titulo` | texto, 1 a 60 | `titulo` |
| `categoria` | `paes`, `tortas`, `bolos`, `doces`, `fit`, `primeiros-passos`, `massas`, `salgados`, `sopas`, `outros` | `categoria` |
| `icone` | texto, até 80 | `icone` |
| `nivel` | `facil`, `medio`, `dificil` ou `null` | `nivel` |
| `tempoTotalMin` | inteiro maior que 0 ou `null` | `tempo_total_min` |
| `rendimentoQtd` | número maior que 0 | `rendimento_qtd` |
| `rendimentoUnidade` | texto, 1 a 40 | `rendimento_unidade` |
| `videoUrl` | texto até 500 ou `null` | `video_url` |
| `criadaEm` | texto ISO | `criada_em` |
| `atualizadaEm` | texto ISO | `atualizada_em` |
| `excluidaEm` | texto ISO ou `null` (preenchido: lixeira) | `excluida_em` |
| `ingredientes` | lista de até 100: `nome`, `quantidade`, `unidade`, `escala`, `substituto` | `ingredients` |
| `passos` | lista de até 100: `titulo`, `instrucao`, `duracaoSeg` | `steps` |
| `servidorAtualizadoEm` | `serverTimestamp()` | nenhuma |

Os tamanhos de texto e de lista estão em `src/features/recipes/limites.ts` (ver [limites](#limites-de-tamanho)).

A ordem das listas é a `posicao`. Não sobem: `id`, `origem` (é sempre `usuario`), `slug`, `usuario_id` (o dono é o caminho) e `salva_em`, que nas receitas da pessoa é igual a `criada_em` e é refeito ao baixar.

### Marca de exclusão

No mesmo caminho, no lugar da receita apagada de vez, com exatamente estes campos:

| Campo | Tipo e limite | No aparelho |
| :-- | :-- | :-- |
| `uuid` | texto, igual ao id do documento | `exclusoes_pendentes.uuid` |
| `apagada` | sempre `true` | nenhuma |
| `apagadaEm` | texto até 40 | `exclusoes_pendentes.excluida_em` |
| `servidorAtualizadoEm` | `serverTimestamp()` | nenhuma |

## Sincronização

Só para quem entrou com a conta na nuvem. O motor é `src/features/sync/sincronizar.ts`; quando ele roda, `agendador.ts`; a conversa com o Firestore, `firestore-nuvem.ts`, atrás da interface `nuvem.ts` (nos testes, `testing/nuvem-falsa.ts`).

### Quando

- ao abrir o app, com a sessão pronta;
- ao voltar ao primeiro plano, se o último ciclo começou há 60 s ou mais;
- 20 s depois da última edição (várias edições viram uma subida). Os repositórios avisam em `src/db/edicoes-locais.ts`.

Não há botão: é tudo automático. O Perfil só mostra o estado.

Um ciclo por vez: o que chega durante um vira um único ciclo extra. Sair ou excluir a conta cancela o agendado e interrompe o ciclo. **Sem ouvintes em tempo real**, para economizar a cota, e sem nada em segundo plano com o app fechado.

### Ciclo: baixar, depois subir

**Baixar**

1. Receitas e marcas com `servidorAtualizadoEm >= cursor`, em páginas de 300. O cursor (`sync.cursor.<id>`) é o maior horário **do servidor** já recebido e só avança depois de a página inteira ser aplicada. Sem cursor, baixa tudo.
2. Cada documento é conferido (tipos, chaves, datas, limites, `validarReceita`, `uuid` igual ao id). O que não passa é ignorado, contado e registrado só com o motivo. O cursor segue adiante: ele só volta a ser lido se mudar na nuvem.
3. Marca de exclusão: apaga a receita local, sem anotar exclusão. Sempre vence.
4. Receita: se não existe, é inserida. Se existe, **vale o `atualizadaEm` mais recente; no empate, a nuvem**. Se a local for mais nova, fica e sobe. Versão igual à local não é regravada. Cada receita entra numa transação.
5. Uma receita com `uuid` em `exclusoes_pendentes` é ignorada: foi apagada aqui e a marca ainda vai subir.
6. Salvas: a lista da nuvem substitui a local se o `atualizadoEm` for igual ou mais novo. Slugs que o app não conhece ficam em `sync.salvas.desconhecidas.<id>` e voltam no envio.

**Subir**

- Receitas **sujas**: `atualizada_em` diferente de `enviada_em`. `enviada_em` só é gravada depois de o servidor confirmar, e só se a receita não mudou durante o envio. Assim o que acabou de ser baixado não volta.
- As linhas de `exclusoes_pendentes` viram marcas e só são apagadas depois de confirmadas.
- Lotes de até 400 gravações (ou cerca de 3 MB), cada um tudo ou nada.
- Receitas acima dos [limites](#limites-de-tamanho) não sobem; o Perfil diz quantas são.
- Salvas: sobem se `salvas.atualizada.<id>` for diferente de `salvas.enviada.<id>`.

### Falhas

Um erro interrompe o ciclo sem estragar nada: cada gravação local é uma transação, e cursor e `enviada_em` só avançam depois de confirmados. Depois de uma falha (sem rede ou outra), tenta de novo em 2, 4, 8 e depois a cada 15 min, com o app aberto. Só `permission-denied` não é repetido sozinho, porque insistir não resolve: o próximo gatilho tenta uma vez. Conta que não vale mais não é repetida: ver [conta excluída em outro aparelho](#conta-excluída-em-outro-aparelho).

O SDK sem cache em disco não recusa uma gravação feita sem internet, só fica esperando. Por isso há um prazo de 20 s, e as leituras vão sempre ao servidor (nunca ao cache, que devolveria uma lista vazia).

No log entram só códigos e contagens. A tela nunca mostra o código.

### Exclusão definitiva

Excluir da lixeira, esvaziá-la e a limpeza dos 30 dias gravam `uuid`, dono e hora em `exclusoes_pendentes`, na mesma transação. Excluir a conta local e atualizar o catálogo não gravam nada (excluir a conta apaga também o que ela tinha pendente). Linhas com `usuario_id = 0` são de quem usava sem conta e são ignoradas.

A sincronização não apaga o documento; grava no lugar dele a [marca de exclusão](#marca-de-exclusão). Se apagasse, os outros aparelhos não ficariam sabendo, porque a busca pelo que mudou não devolve documentos apagados.

- A marca é gravada com `set` **sem** `merge`. Com `merge` ou `update`, os campos da receita continuariam no documento e as regras recusariam.
- Uma marca nunca volta a ser receita: as regras só aceitam trocá-la por outra marca, o que impede um aparelho desatualizado de ressuscitar a receita.
- O dono pode apagar o documento, e só a [exclusão da conta](#exclusão-da-conta) faz isso. Fora dela o app não deve apagar: apagada a marca, o mesmo `uuid` aceitaria uma receita de novo.
- As marcas ficam na nuvem **para sempre**. São pequenas; limpá-las é uma melhoria futura.

## Exclusão da conta

`excluirConta`, em `auth-service-nuvem.ts`, apaga a nuvem **antes** da conta: sem a conta, ninguém mais consegue apagar os dados de lá. A ordem:

1. Confere a sessão e pede a senha de novo (senha errada conta como tentativa).
2. Pausa a sincronização da conta e espera o ciclo em andamento sair (`pausarSincronizacao`, em `sincronizar.ts`).
3. `apagarTudo`: receitas e marcas em páginas de 400 (uma leitura no servidor e um lote por página) e, por último, `usuarios/{uid}`.
4. Apaga o usuário do Authentication.
5. Apaga os dados do aparelho, a foto e a sessão.

| Falha | O que acontece |
| :-- | :-- |
| Sem internet antes de apagar qualquer coisa | Nada muda. Mensagem: "Para excluir a conta você precisa estar online, para apagar também os dados da nuvem." |
| No meio do passo 3, ou no passo 4 | A conta continua e o aparelho não perde nada. Mensagem: "Não foi possível excluir a conta. Tente de novo." (ou a que pede a senha outra vez, se o Firebase exigir login recente). A sincronização volta e repõe a nuvem |
| Depois do passo 4 | A conta já não existe: o erro é registrado e o app sai |

Para a nuvem ser reposta, `reiniciarSincronizacao` esquece o cursor, a marca das salvas enviadas, os slugs desconhecidos e o `enviada_em` das receitas. Isso é gravado **antes** da primeira exclusão, para valer mesmo que o app seja fechado no meio.

### Conta excluída em outro aparelho

Antes de cada ciclo, o app pergunta ao Authentication se a conta ainda existe (o token guardado valeria por até 1 h, e o aparelho regravaria dados de uma conta apagada). Se não existir, estiver desativada ou com o acesso revogado, o agendador para e o app sai da conta. As receitas continuam no banco do aparelho. Nada é apagado nele.

## Preparo no aparelho (feito)

### Datas na lixeira

Mover e restaurar gravam `atualizada_em`, para a sincronização perceber a mudança e resolver o conflito. O prazo de 30 dias continua contando por `excluida_em`. Nenhuma tela mostra nem ordena por `atualizada_em`.

### Limites de tamanho

`src/features/recipes/limites.ts` é o único lugar. Os de título (60), unidade do rendimento (40), link (500), ingredientes (100) e passos (100) repetem as regras; nome do ingrediente (80), substituto (80), título do passo (80) e instrução (2000) só o app confere. O formulário limita os campos e desabilita o botão de adicionar no 100º item, e `validarReceita` recusa o que passar, em todo caminho que grava receita.

Receitas antigas acima dos limites não são cortadas nem apagadas: continuam funcionando, e o erro só aparece quando a pessoa edita e salva. A sincronização não sobe o que `receitaCabeNaNuvem` recusar (`motivosParaNaoSubir` diz por quê). Ela confere só tamanhos.

### Data das salvas

Salvar ou tirar uma receita do catálogo, e levar as salvas do visitante para uma conta, gravam a hora em `meta` (`salvas.atualizada.<usuario_id>`), na mesma transação; `obterDataDasSalvas` a lê. `null` quer dizer que a lista não mudou desde que o app passou a anotar. Uma receita que sai do catálogo numa atualização do app não muda a data.

## Conta local e UID (etapa 2, feita)

- A migração V5 cria `usuarios.firebase_uid`, que liga o usuário do aparelho ao `uid` do Firebase. O índice único de e-mail passou a valer só para contas locais.
- A senha não é guardada no aparelho. A senha de uma conta local antiga não vai para o Firebase: a pessoa cria uma conta na nuvem.
- Contas locais antigas não são ligadas por e-mail, migradas nem apagadas; ficam inacessíveis enquanto a nuvem estiver configurada.
- No primeiro acesso num aparelho com receitas do modo sem conta, o app **pergunta** se quer levá-las. Receitas de contas locais antigas não entram nessa pergunta.
- O nome vai para o `displayName` do Firebase Authentication; a foto fica no aparelho.
- Excluir a conta: ver [exclusão da conta](#exclusão-da-conta).

### No console do Firebase

À mão, em Authentication: ativar o método e-mail e senha, exigir no mínimo 8 caracteres na política de senha e pôr os modelos de e-mail em Português (Brasil).

## Relógio do aparelho errado

`atualizadaEm` vem do relógio do aparelho. Um relógio adiantado faz aquela versão vencer conflitos que não deveria; um atrasado, perder. O download não é afetado, porque usa a hora do servidor. O prazo de 30 dias da lixeira também segue o aparelho: um relógio adiantado apaga antes, e essa exclusão subiria para a nuvem. Para a versão 1 o risco é aceito; uma melhoria é não subir a exclusão automática de uma receita que mudou na nuvem depois de ter ido para a lixeira.

## Cotas do plano Spark

Leituras, gravações, exclusões e armazenamento têm limites, e há um tamanho máximo por documento. **Confira os valores atuais na [página de preços do Firebase](https://firebase.google.com/pricing).** O desenho economiza: sem ouvintes em tempo real, baixa só o que mudou e usa um documento por receita. Um ciclo sem novidades faz pelo menos duas leituras (a consulta e o documento da pessoa) e nenhuma gravação.

## O que sai do aparelho

A [Política de Privacidade](https://abebuh21.github.io/miolo/privacidade/) descreve esta lista: se ela mudar, mude também o texto (ver [`conta.md`](conta.md#termos-de-uso-e-política-de-privacidade)). Só com conta na nuvem. Desde a etapa 2:

- e-mail, senha e nome, para o Firebase Authentication;
- dados técnicos que o Google coleta ao atender o serviço (conferir nos termos do Firebase).

Desde a etapa 3:

- as receitas criadas pela pessoa: título, categoria, ícone, nível, tempo, rendimento, link de vídeo, ingredientes, passos e datas, inclusive as que estão na lixeira;
- das apagadas de vez, só a marca: `uuid` e hora;
- os slugs das receitas do catálogo salvas.

Não sai: foto de perfil, receitas do catálogo, o hash da senha local e o controle de tentativas de login. Sem conta, nada sai.

### O que é apagado ao excluir a conta

- no Firestore: todas as receitas (as da lixeira também), as marcas de exclusão e o documento com as salvas;
- no Firebase Authentication: o usuário (e-mail, senha e nome);
- no aparelho em que a exclusão é feita: a conta, as receitas, a lixeira, as salvas e a foto de perfil.

Não é apagado pelo app: as receitas que já estavam em **outros aparelhos** (ficam no banco deles, e o app sai da conta) e as receitas do modo sem conta. O Google pode manter registros e cópias de segurança do serviço por prazos próprios, que o app não controla nem promete (conferir nos termos do Firebase).

## Regras do Firestore

Ficam em [`firestore.rules`](../firestore.rules), e `firebase.json` aponta para elas. Publique pelo console (Firestore > Regras), colando o conteúdo.

### Teste automático

`npm run test:regras` sobe o emulador do Firestore e roda `regras/firestore.test.ts` contra as regras do repositório, no projeto de mentira `demo-miolo`: sem login no Firebase, sem `.env` e sem tocar no projeto real. Precisa de **Java 21 ou mais novo**; a primeira vez baixa o emulador. O `npm test` comum não roda esses testes. No CI, é o workflow `regras.yml`.

O limite do título (60) é contado em unidades UTF-16, como no app: letra com acento vale 1 e emoji costuma valer 2.

O que elas **não** conferem, porque as regras não percorrem listas: o conteúdo de cada ingrediente e passo (tipos e tamanho dos textos). O app confere ao baixar. O tamanho de cada slug é conferido na lista juntada por vírgulas, então um texto com vírgulas passaria em pedaços.

### Casos da tabela

Os testes cobrem estes casos; a tabela fica de referência e serve para conferir à mão as regras publicadas. No console, Firestore > Regras > **Playground de regras**. "Dono" é uma simulação autenticada com o mesmo `uid` do caminho (use um `uid` inventado, como `uid-de-teste`). Id de exemplo: `11111111-1111-4111-8111-111111111111`.

Receita válida para as gravações (`servidorAtualizadoEm` é do tipo timestamp e precisa ser igual ao horário da requisição simulada):

```json
{
  "uuid": "11111111-1111-4111-8111-111111111111",
  "titulo": "Pão de teste",
  "categoria": "paes",
  "icone": "paes",
  "nivel": null,
  "tempoTotalMin": null,
  "rendimentoQtd": 1,
  "rendimentoUnidade": "pão",
  "videoUrl": null,
  "criadaEm": "2026-01-01T00:00:00.000Z",
  "atualizadaEm": "2026-01-01T00:00:00.000Z",
  "excluidaEm": null,
  "ingredientes": [],
  "passos": [],
  "servidorAtualizadoEm": "(timestamp)"
}
```

| # | Simulação | Esperado |
| :-- | :-- | :-- |
| 1 | Dono cria `usuarios/uid-de-teste/receitas/<id>` com a receita válida | permite |
| 2 | Dono lê e apaga esse documento | permite |
| 3 | Outro usuário lê, cria ou apaga no mesmo caminho | nega |
| 4 | Sem autenticação, lê ou cria | nega |
| 5 | Dono cria com um campo extra (`"admin": true`) | nega |
| 6 | Dono cria sem um dos campos | nega |
| 7 | Título com 61 caracteres ou mais | nega |
| 8 | Id do documento diferente do campo `uuid` | nega |
| 9 | Id que não é um UUID (e `uuid` igual a ele) | nega |
| 10 | `categoria` fora da lista, `rendimentoQtd` 0 ou `nivel` inventado | nega |
| 11 | `servidorAtualizadoEm` como texto ou com outro horário | nega |
| 12 | `ingredientes` com 101 itens | nega |
| 13 | Dono grava `usuarios/uid-de-teste` com `{ "salvas": ["pao-de-leite-macio"], "atualizadoEm": "2026-01-01T00:00:00.000Z" }` | permite |
| 14 | O mesmo com `"salvas": []` | permite |
| 15 | Slug com 81 caracteres, um número na lista ou um campo a mais | nega |
| 16 | Qualquer outro caminho (`outra/coisa`), mesmo autenticado | nega |
| 17 | Dono cria a marca válida (abaixo) | permite |
| 18 | A marca com um campo a mais (`"titulo": "x"`) | nega |
| 19 | A marca sem `apagadaEm` | nega |
| 20 | A marca com `"apagada": false` | nega |
| 21 | Dono atualiza um documento que é receita, gravando a marca | permite |
| 22 | Dono atualiza um documento que é marca, gravando a receita válida | nega |
| 23 | Dono atualiza um documento que é marca, gravando outra marca | permite |
| 24 | Outro usuário cria ou atualiza a marca | nega |

Marca válida:

```json
{
  "uuid": "11111111-1111-4111-8111-111111111111",
  "apagada": true,
  "apagadaEm": "2026-01-01T00:00:00.000Z",
  "servidorAtualizadoEm": "(timestamp)"
}
```

Os casos 21 a 23 são de **atualização**, e o Playground usa o que está gravado no banco: crie antes o documento em Firestore > Dados (o console ignora as regras), com `apagada: true` para os casos 22 e 23 e sem esse campo para o 21. Apague-o depois.

Se o Playground não deixar igualar o horário do caso 1, ele falha só por isso; confira-o gravando pelo app, que usa `serverTimestamp()`.

## Riscos e perguntas em aberto

- **Duas listas de salvas mudadas offline:** como a lista inteira substitui a outra, uma das mudanças se perde. Vale também para quem aceita levar as salvas do modo sem conta antes de o primeiro download terminar.
- **Ordem das salvas:** quando a lista vem da nuvem, todas ficam com a mesma data e a ordem entre elas em Minhas Receitas se perde.
- **Receita que as regras recusem:** o lote é tudo ou nada, então uma só travaria o envio das outras. O app aplica os mesmos limites antes de enviar; se as regras mudarem, mude os dois juntos.
- **Limpeza dos 30 dias antes de baixar:** ela roda ao abrir, antes da sincronização. Um aparelho parado há um mês apaga da própria lixeira uma receita que outro já restaurou, e a marca a apaga em todos. Melhoria: na conta na nuvem, só limpar depois de um ciclo completo.
- **Documento ignorado:** se uma versão futura do app passar a entendê-lo, ele não é baixado de novo até mudar na nuvem.
- **Telas abertas:** Estante, Perfil e Lixeira se atualizam quando algo chega. A Bancada e o formulário, não.
- **Nome da pessoa:** decidido na etapa 2: vai no `displayName` do Authentication. O nome mudado sem internet não é reenviado depois.
- **Exclusão interrompida:** a nuvem é reposta com o que está no aparelho. As marcas já enviadas e apagadas não voltam (um aparelho muito desatualizado poderia trazer de volta uma receita excluída), e uma receita de outro aparelho que este ainda não tinha baixado só volta se for editada lá.
- **Outro aparelho sincronizando na hora da exclusão:** um ciclo que já tinha passado da conferência da conta pode gravar depois de a coleção ser lida, e esse documento ficaria sem dono.
- **Número na lista de salvas:** as regras aceitam (o `join` o transforma em texto), ao contrário do caso 15. Só o próprio dono consegue gravar assim, e o app ignora o documento. Está marcado como falha conhecida no teste.
- **Uso indevido:** sem App Check (fora do escopo), alguém com a chave pública pode criar contas e gastar a cota dentro do próprio `uid`.
- **Firestore no React Native:** o SDK web foi feito para navegador, e a parte que fala com ele (`firestore-nuvem.ts`) só é testada com o SDK de mentira. Testar em aparelho real, com rede instável.
