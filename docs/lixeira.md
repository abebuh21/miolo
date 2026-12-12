# Lixeira

Excluir uma receita criada por você é **lógico**: a linha ganha `excluida_em` (data ISO) e some da Estante, da busca e dos filtros. Ela fica 30 dias (`DIAS_NA_LIXEIRA`, em `src/features/recipes/trash.ts`) e depois é apagada de vez. Só receitas criadas pelo usuário vão para a lixeira; as do catálogo nunca (RN04, RN05).

## Fluxos

| O quê | Onde | Como |
| :-- | :-- | :-- |
| Mover para a lixeira | Editar receita > "Mover para a lixeira" | Pede confirmação, volta à Estante e mostra "Receita movida para a lixeira" com **Desfazer** por alguns segundos |
| Desfazer | Aviso | `restaurarDaLixeira` e as listas abertas recarregam |
| Ver | Perfil > "Lixeira" (também para quem está sem conta) | Cada receita mostra "Excluída em dd/mm" e "Some em N dias", "Some amanhã" ou "Some hoje" |
| Restaurar | Card | Devolve a receita à Estante, com o conteúdo de antes |
| Excluir de vez | Card | Modal "Excluir de vez?" (botão destrutivo e "Manter na lixeira") |
| Esvaziar | Topo da lixeira | Modal de confirmação; apaga só as receitas desta conta |

Com a lixeira vazia aparece "A lixeira está vazia" e o botão "Voltar ao meu caderno".

## Prazo e limpeza

- `diasRestantes(excluidaEm, agora)` conta em períodos de 24 h, arredondando para cima, entre 0 e 30. Recebe `agora` por parâmetro, então os testes não dependem do relógio. Uma data ilegível vale o prazo inteiro, para nunca apagar nada por engano;
- `limparLixeiraExpirada` apaga o que passou do prazo, de todas as contas. Roda a cada abertura do app (`src/db/init.ts`) e ao abrir a lixeira;
- apagar uma receita leva junto ingredientes e passos (`ON DELETE CASCADE`), numa transação.

## Dono

Cada função do repositório recebe o `usuarioId`. Uma conta não vê, não restaura nem apaga a lixeira de outra: a receita de outro usuário responde "não encontrada".

## Como testar

`npm test` (`src/db/__tests__`, `src/features/recipes/__tests__/trash.test.ts`). Na tela: mova uma receita para a lixeira, toque em "Desfazer"; mova de novo e abra Perfil > Lixeira. Para ver o prazo vencer sem esperar 30 dias, mude a data do aparelho para 31 dias adiante e reabra o app.
