# Banco de dados

O Miolo é offline-first: tudo fica em um banco SQLite no aparelho (`miolo.db`, via `expo-sqlite`).

## Tabelas

```mermaid
erDiagram
  recipes ||--|{ ingredients : tem
  recipes ||--|{ steps : tem

  recipes {
    INTEGER id PK
    TEXT titulo
    TEXT categoria "paes, tortas, bolos, doces, outros"
    TEXT icone
    TEXT origem "nativa ou usuario"
    TEXT nivel "facil, medio, dificil ou nulo"
    INTEGER tempo_total_min "nulo permitido"
    REAL rendimento_qtd "maior que 0"
    TEXT rendimento_unidade
    TEXT video_url "nulo permitido"
    TEXT salva_em "ISO; preenchido = Minhas Receitas"
    TEXT excluida_em "ISO; preenchido = lixeira"
    TEXT criada_em
    TEXT atualizada_em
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
```

Índices: `recipes` por `origem`, `categoria`, `salva_em` e `excluida_em`; `ingredients` e `steps` por `receita_id, posicao`.

## Onde está cada coisa

| Arquivo | Conteúdo |
| :-- | :-- |
| `src/db/schema.ts` | SQL das migrações |
| `src/db/migrations.ts` | Aplica as migrações pendentes |
| `src/db/init.ts` | O que roda na abertura: migrações, seed de desenvolvimento e limpeza da lixeira |
| `src/db/recipes-repository.ts` | Leitura e escrita de receitas (recebe o banco como parâmetro) |
| `src/db/seed-dev.ts` | Receitas de exemplo, só em desenvolvimento e com o banco vazio |
| `src/features/recipes/` | Tipos, validação, prazo da lixeira e erros, sem dependência do SQLite |

## Regras garantidas por função

| Função | O que garante |
| :-- | :-- |
| `criarReceita` | Valida (RN01, RN06, RN07); origem `usuario`; ícone igual à categoria; já entra em Minhas Receitas; grava tudo ou nada |
| `obterReceita` | Devolve ingredientes e passos em ordem, ou `null`. Também devolve receitas que estão na lixeira |
| `listarReceitas` | Catálogo: nativas, em ordem alfabética. Minhas: `salva_em` preenchido, mais recentes primeiro. Nunca mostra a lixeira |
| `contarMinhasReceitas` | Mesmo critério da aba Minhas |
| `atualizarReceita` | Só do usuário (RN04) e fora da lixeira; valida; substitui ingredientes e passos |
| `salvarNativaEmMinhas` | Só nativas (RF05); salvar de novo mantém a data |
| `removerDeMinhas` | Só nativas; a receita continua no catálogo (RN05) |
| `moverParaLixeira` | Só do usuário (RN04); não reinicia o prazo de quem já está lá |
| `restaurarDaLixeira` | Só do usuário e que esteja na lixeira; volta para Minhas Receitas |
| `listarLixeira` | Excluídas mais recentes primeiro |
| `excluirDefinitivamente` | Só do que já está na lixeira (exclusão em duas etapas, RN05) |
| `esvaziarLixeira` | Apaga toda a lixeira e devolve a quantidade |
| `limparLixeiraExpirada` | Apaga o que completou 30 dias (RF18) e devolve a quantidade. Roda a cada abertura |

O próprio banco também impede que uma receita nativa receba `excluida_em`.

### Erros

As funções lançam `ErroDeDominio`, com um `codigo`: `VALIDACAO` (detalhes em `errosDeValidacao`), `NAO_ENCONTRADA`, `RECEITA_NATIVA`, `RECEITA_DO_USUARIO`, `NA_LIXEIRA` ou `FORA_DA_LIXEIRA`.

### Busca

A busca por título ignora maiúsculas e acentos. A normalização é feita em JavaScript depois da consulta, porque o SQLite não faz isso sozinho e o volume de receitas no aparelho é pequeno. Se a lista crescer muito, vale criar uma coluna `titulo_normalizado` em uma nova migração.

### Transações

Usamos `withTransactionAsync`. A alternativa `withExclusiveTransactionAsync` abre outra conexão (sem `PRAGMA foreign_keys`) e não funciona na web. Evite disparar várias escritas em paralelo: aguarde cada uma.

## Como adicionar uma migração

A versão do banco fica em `PRAGMA user_version`. Cada migração roda uma única vez, dentro de uma transação.

1. Em `src/db/schema.ts`, exporte o SQL novo, por exemplo `SCHEMA_V2`:
   ```ts
   export const SCHEMA_V2 = `ALTER TABLE recipes ADD COLUMN notas TEXT;`;
   ```
2. Em `src/db/migrations.ts`, acrescente ao **fim** da lista: `const MIGRACOES = [SCHEMA_V1, SCHEMA_V2];`
3. Atualize os tipos, o repositório e este documento.

Nunca edite nem reordene uma migração que já chegou à `main`: quem já tem o banco não vai executá-la de novo. Durante o desenvolvimento, para recomeçar do zero, apague os dados do app no aparelho.
