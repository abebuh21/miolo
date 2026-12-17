# Preparo em andamento (RF19, RF28, RN09)

> **Planejado (v1.5).** Hoje o app descarta o preparo ao sair (RF19 da v1.3; ver [`rotas.md`](rotas.md) e [`timer.md`](timer.md)). Este texto descreve o que o protótipo (fluxo H) pede e o que as issues #51 a #54 vão construir. Onde há dúvida, diz "a definir (#NN)".

O preparo ativo continua vivo enquanto a pessoa navega pelo app. Só existe um por vez (RN03).

## Estados

| Estado | O que é |
| :-- | :-- |
| Em andamento | A tela do Mão na massa está aberta, num passo, com o timer do passo (se houver) |
| Minimizado | A pessoa tocou em "<". A tela do preparo some, o preparo segue vivo e o mini card aparece acima da navbar |
| Tempo esgotado | O timer do passo chegou a zero. Com o preparo minimizado, o mini card vira o aviso coral "Tempo! {título do passo}", com "Toque para voltar ao preparo" |
| Encerrado | A pessoa tocou em "X" e confirmou "Sair do preparo". Tudo é descartado |
| Concluído | O último passo foi concluído (RF20). O preparo é limpo |

## Transições

| De | Ação | Para |
| :-- | :-- | :-- |
| (nenhum) | "Mão na massa" na Bancada | Em andamento |
| Em andamento | "<" | Minimizado (volta à tela de onde veio) |
| Minimizado | Toque no mini card | Em andamento, no mesmo passo e com o timer certo |
| Em andamento ou minimizado | O timer do passo chega a zero | Tempo esgotado |
| Tempo esgotado | Toque no mini card | Volta ao preparo; se já abre no estado "Tempo!": a definir (#52) |
| Em andamento | "X" e "Sair do preparo" | Encerrado |
| Em andamento | "X" e "Continuar preparando" | Em andamento (nada muda) |
| Em andamento | "Concluí este passo" no último passo | Concluído |
| Minimizado | Tentar começar outra receita | Modal "Já tem um preparo em andamento": "Voltar ao preparo" (volta) ou "Encerrar e começar este" (Encerrado e começa o novo) |
| Qualquer um | Sair da conta ou excluí-la | Encerrado |

O botão voltar do Android minimiza ou abre a confirmação: a definir (#51). O modal de outra receita aparece ao abrir a Bancada ou só ao tocar em "Mão na massa", e o que acontece com a mesma receita em outra escala: a definir (#53).

## O que persiste

O preparo fica num provedor no layout raiz, fora da tela, com:

* receita e escala;
* passo atual e passos concluídos;
* o timer, pelo **horário de término**, não por contagem na tela (como já é em [`timer.md`](timer.md));
* se está minimizado.

Isso vale enquanto o app está aberto, em memória. Se o preparo sobrevive ao fechamento do app, a definir (#51); se sobreviver, fica só no aparelho, sem ir para a nuvem. O que acontece quando a receita é editada ou vai para a lixeira durante o preparo: a definir (#51).

## Relação com o timer e as notificações

[`timer.md`](timer.md) descreve hoje um timer preso ao passo, que cancela o aviso e a vibração ao sair do preparo. Com o preparo minimizado isso muda: o timer continua, e o fim do passo avisa por notificação local agendada (`timer-notifications.ts`), som e vibração (RF12), além do mini card. Encerrar ou concluir o preparo cancela o aviso agendado, como hoje.

Pontos em aberto:

* a tela fica ligada (RF14) com o preparo minimizado, ou só na tela do preparo (#51);
* o que o mini card mostra num passo sem timer (#52);
* se o "Tempo!" passa por cima da gaveta da calculadora (#54).

## Dúvidas em aberto (#51)

* O botão voltar do Android minimiza ou abre a confirmação?
* A tela fica ligada (RF14) também com o preparo minimizado, ou só na tela do preparo?
* Se o app for fechado e reaberto, o preparo se perde (como hoje) ou volta? Se voltar, guardar só no aparelho.
* Receita editada ou enviada para a lixeira durante o preparo: o que acontece?
