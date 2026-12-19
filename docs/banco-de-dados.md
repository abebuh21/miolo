# Banco de dados

O Miolo é offline-first: tudo fica em um banco SQLite no aparelho (`miolo.db`, via `expo-sqlite`).

## Tabelas

```mermaid
erDiagram
  recipes ||--|{ ingredients : tem
  recipes ||--|{ steps : tem
  recipes ||--o{ receitas_salvas : "salva em"
  usuarios ||--o{ recipes : possui
  usuarios ||--o{ receitas_salvas : salva

  recipes {
    INTEGER id PK
    TEXT titulo
    TEXT categoria "paes, tortas, bolos, doces, fit, primeiros-passos, massas, salgados, sopas, outros"
    TEXT icone
    TEXT origem "nativa ou usuario"
    TEXT slug UK "só nativas; nulo nas do usuário"
    TEXT nivel "facil, medio, dificil ou nulo"
    INTEGER tempo_total_min "nulo permitido"
    REAL rendimento_qtd "maior que 0"
    TEXT rendimento_unidade
    TEXT video_url "nulo permitido"
    INTEGER usuario_id "dono; 0 = sem conta"
    TEXT salva_em "ISO; receitas do usuário: preenchido = Minhas Receitas. Nativas: sempre nulo (ver receitas_salvas)"
    TEXT excluida_em "ISO; preenchido = lixeira"
    TEXT criada_em
    TEXT atualizada_em
    TEXT uuid UK "só do usuário; nulo nas nativas"
    TEXT enviada_em "atualizada_em já confirmada na nuvem"
  }
  ingredients {
    INTEGER id PK
    INTEGER receita_id FK "ON DELETE CASCADE"
    INTEGER posicao
    TEXT nome
    REAL quantidade "nulo = a gosto"
    TEXT unidade
    INTEGER escala "0 ou 1, padrão 1"
    TEXT substituto "nulo permitido"
  }
  steps {
    INTEGER id PK
    INTEGER receita_id FK "ON DELETE CASCADE"
    INTEGER posicao
    TEXT titulo
    TEXT instrucao
    INTEGER duracao_seg "nulo = sem timer"
  }
  usuarios {
    INTEGER id PK
    TEXT nome
    TEXT email UK "minúsculas"
    TEXT senha_hash
    TEXT sal
    TEXT foto_uri "nulo permitido"
    TEXT criado_em
  }
  receitas_salvas {
    INTEGER usuario_id PK
    INTEGER receita_id PK "ON DELETE CASCADE"
    TEXT salva_em
  }
  meta {
    TEXT chave PK
    TEXT valor
  }
  exclusoes_pendentes {
    TEXT uuid PK
    INTEGER usuario_id
    TEXT excluida_em
  }
```

Índices: `recipes` por `origem`, `categoria`, `salva_em`, `excluida_em`, `(usuario_id, excluida_em)` e `slug` e `uuid` (únicos; vários nulos são permitidos); `exclusoes_pendentes` por `usuario_id`; `usuarios` por `email` (único); `ingredients` e `steps` por `receita_id, posicao`.

`meta` guarda informações do próprio banco: `catalogo_versao`, `nuvem.adocao.<usuario_id>` (resposta sobre as receitas sem conta) e, para a [sincronização](nuvem.md#sincronização):

| Chave | Valor |
| :-- | :-- |
| `salvas.atualizada.<usuario_id>` | quando a lista de salvas mudou |
| `salvas.enviada.<usuario_id>` | a data acima, já confirmada na nuvem |
| `sync.cursor.<usuario_id>` | maior `servidorAtualizadoEm` recebido (segundos e nanossegundos com zeros à esquerda) |
| `sync.ultima.<usuario_id>` | quando o último ciclo completo terminou |
| `sync.salvas.desconhecidas.<usuario_id>` | lista JSON de slugs da nuvem que este app não conhece |

Excluir a conta apaga as chaves dela.

### `enviada_em` (V6)

O `atualizada_em` da última vez que a receita foi confirmada igual à da nuvem. Uma receita do usuário está **suja** (precisa subir) quando `atualizada_em` é diferente de `COALESCE(enviada_em, '')`. A migração deixa o campo vazio: tudo o que já existia sobe na primeira sincronização.

### Categorias novas (V7)

O SQLite não altera um `CHECK`, então a V7 recria `recipes` com as 10 categorias (`paes`, `tortas`, `bolos`, `doces`, `fit`, `primeiros-passos`, `massas`, `salgados`, `sopas`, `outros`). Como apagar a tabela com as chaves estrangeiras ligadas apagaria também `ingredients`, `steps` e `receitas_salvas`, a migração copia as quatro tabelas para temporárias, recria `recipes` e os índices, devolve tudo e apaga as cópias. Nada muda nas receitas que já existiam.

### `uuid` e exclusões pendentes (V4)

`recipes.uuid` identifica a receita criada pelo usuário em qualquer aparelho. A migração preenche o das receitas que já existiam e `inserirReceita` cria o das novas; as do catálogo ficam sem.

`exclusoes_pendentes` guarda o que foi apagado de vez, até a nuvem ser avisada. Ganha uma linha, na mesma transação, ao excluir definitivamente, ao esvaziar a lixeira e na limpeza dos 30 dias. Mover para a lixeira, restaurar, atualizar o catálogo e excluir a conta não gravam (excluir a conta apaga também as pendências dela).

## Onde está cada coisa

| Arquivo | Conteúdo |
| :-- | :-- |
| `src/db/schema.ts` | SQL das migrações |
| `src/db/migrations.ts` | Aplica as migrações pendentes |
| `src/db/init.ts` | O que roda na abertura: migrações, exemplo de desenvolvimento, catálogo e limpeza da lixeira |
| `src/db/recipes-repository.ts` | Leitura e escrita de receitas (recebe o banco e o `usuarioId` como parâmetros) |
| `src/db/users-repository.ts` | Contas: criar (a primeira adota as receitas sem dono), perfil, senha e excluir com tudo o que é dela |
| `src/db/sync-repository.ts`, `sync-meta.ts` | O que a sincronização lê e grava |
| `src/db/fila.ts` | Uma escrita por vez no banco |
| `src/db/edicoes-locais.ts` | Aviso de que a pessoa mudou algo que sobe |
| `src/db/testing/banco-em-memoria.ts` | SQLite real em memória para os testes |
| `src/db/seed-catalogo.ts` | Grava o catálogo nativo quando a versão dele muda |
| `src/db/seed-dev.ts` | Uma receita de usuário de exemplo, só em desenvolvimento e com o banco vazio |
| `src/data/catalogo.json` | As receitas nativas (versão legível em `docs/catalogo.md`) |
| `src/features/recipes/` | Tipos, validação, prazo da lixeira e erros, sem dependência do SQLite |

## Regras garantidas por função

| Função | O que garante |
| :-- | :-- |
| `criarReceita` | Valida (RN01, RN06, RN07); origem `usuario`; ícone igual à categoria; já entra em Minhas Receitas; grava tudo ou nada |
| `obterReceita` | Devolve ingredientes e passos em ordem, ou `null`. Também devolve receitas que estão na lixeira |
| `listarReceitas` | Catálogo: nativas, em ordem alfabética. Minhas: criadas pela conta e catálogo salvo por ela, mais recentes primeiro. Nunca mostra a lixeira nem receitas de outras contas |
| `contarMinhasReceitas` | Mesmo critério da aba Minhas |
| `contarDoUsuario` | Criadas, salvas do catálogo e na lixeira (perfil) |
| `atualizarReceita` | Só do usuário (RN04) e fora da lixeira; valida; substitui ingredientes e passos |
| `salvarNativaEmMinhas` | Só nativas (RF05); salvar de novo mantém a data. Anota quando a lista mudou |
| `removerDeMinhas` | Só nativas; a receita continua no catálogo (RN05). Anota quando a lista mudou |
| `moverParaLixeira` | Só do usuário (RN04); não reinicia o prazo de quem já está lá. Grava `atualizada_em` |
| `restaurarDaLixeira` | Só do usuário e que esteja na lixeira; volta para Minhas Receitas. Grava `atualizada_em` |
| `listarLixeira` | Excluídas mais recentes primeiro |
| `excluirDefinitivamente` | Só do que já está na lixeira (exclusão em duas etapas, RN05); anota em `exclusoes_pendentes` |
| `esvaziarLixeira` | Apaga toda a lixeira, anota em `exclusoes_pendentes` e devolve a quantidade |
| `limparLixeiraExpirada` | Apaga o que completou 30 dias (RF18), anota em `exclusoes_pendentes` e devolve a quantidade. Roda a cada abertura |

O próprio banco também impede que uma receita nativa receba `excluida_em`.

### Erros

As funções lançam `ErroDeDominio`, com um `codigo`: `VALIDACAO` (detalhes em `errosDeValidacao`), `NAO_ENCONTRADA`, `RECEITA_NATIVA`, `RECEITA_DO_USUARIO`, `NA_LIXEIRA` ou `FORA_DA_LIXEIRA`.

### Busca

A busca por título ignora maiúsculas e acentos. A normalização é feita em JavaScript depois da consulta, porque o SQLite não faz isso sozinho e o volume de receitas no aparelho é pequeno. Se a lista crescer muito, vale criar uma coluna `titulo_normalizado` em uma nova migração.

### Transações

Usamos `withTransactionAsync`. A alternativa `withExclusiveTransactionAsync` abre outra conexão (sem `PRAGMA foreign_keys`) e não funciona na web. Como a conexão é uma só, uma gravação feita durante a transação de outro entra nela, e duas transações juntas dão erro. Por isso toda escrita depois da abertura passa por `naFila` ou `emTransacao` (`fila.ts`). Quem está dentro da fila não pode chamar outra função que também entre nela: trava.

## Catálogo nativo

As 132 receitas do catálogo vivem em `src/data/catalogo.json` e são copiadas para o banco na abertura do app.

### Política de versão

`CATALOGO_VERSAO`, em `src/db/seed-catalogo.ts`, é comparada com `meta.catalogo_versao`. Se forem iguais, nada é feito (é só uma consulta). Se forem diferentes, o catálogo inteiro é validado e depois aplicado em uma única transação:

| Situação do `slug` | O que acontece |
| :-- | :-- |
| Está no JSON e não está no banco | A receita é inserida |
| Está nos dois | Os campos, ingredientes e passos são substituídos. As linhas de `receitas_salvas` são mantidas: quem salvou continua com a receita em Minhas Receitas |
| Está no banco e saiu do JSON | A receita é apagada, e sai do Catálogo e de Minhas Receitas |

Receitas criadas pelo usuário nunca são tocadas. Se qualquer item for inválido, nada é gravado: em desenvolvimento o app mostra o erro com o `slug`; no app publicado, abre com o catálogo anterior.

Nativas sem `slug`, criadas pelo antigo seed de desenvolvimento, são reconhecidas pelo título.

### Como alterar uma receita

1. Edite `src/data/catalogo.json`.
2. Suba `CATALOGO_VERSAO` em `src/db/seed-catalogo.ts`. Sem isso, quem já tem o app não recebe a mudança.
3. Atualize `docs/catalogo.md` e rode `npm test`.

Não troque o `slug` de uma receita publicada: o app entenderia como uma receita removida e outra nova, e quem a salvou a perderia.

Uma receita nova também precisa de `assets/icons/receitas/<slug>.svg` e de `npm run icones`. Os testes em `src/data/catalogo.test.ts` conferem a quantidade total e por categoria, então atualize esses números junto.

## Como adicionar uma migração

A versão do banco fica em `PRAGMA user_version`. Cada migração roda uma única vez, dentro de uma transação.

1. Em `src/db/schema.ts`, exporte o SQL novo, por exemplo `SCHEMA_V5`:
   ```ts
   export const SCHEMA_V5 = `ALTER TABLE recipes ADD COLUMN notas TEXT;`;
   ```
2. Em `src/db/migrations.ts`, acrescente ao **fim** da lista `MIGRACOES`: `{ sql: SCHEMA_V5 }`. O que o SQL não faz (como gerar os `uuid` na V4) vai em `preencher`, que roda na mesma transação.
3. Atualize os tipos, o repositório e este documento.

Nunca edite nem reordene uma migração que já chegou à `main`: quem já tem o banco não vai executá-la de novo. Durante o desenvolvimento, para recomeçar do zero, apague os dados do app no aparelho.
