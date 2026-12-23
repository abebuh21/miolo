# Preparo em andamento

O Mão na massa não é mais uma tela que se descarta ao sair. O preparo (receita, escala, passos, passo atual e timer) vive fora da árvore de telas, em `src/features/cook-mode/active-prep.ts`, e continua enquanto a pessoa navega pelo app. Só existe **um preparo por vez** (RN03).

O timer, a notificação e o alarme estão em [`timer.md`](timer.md). Aqui ficam os estados do preparo e o que acontece em cada passo do uso. As rotas estão em [`rotas.md`](rotas.md#o-preparo-em-andamento).

## Estados

| Estado | O que é | Onde aparece |
| :-- | :-- | :-- |
| **Nenhum** | Não há preparo | O botão "Mão na massa" começa um novo |
| **Aberto** | O preparo está na tela (`/receita/[id]/preparo`) | Tela escura, a tela do aparelho fica ligada |
| **Minimizado** | O preparo continua, sem a tela | Mini card acima da barra de abas |

O timer do passo tem os seus próprios estados (`parado`, `rodando`, `pausado` e `terminado`), descritos em `timer.md`. Eles andam juntos com o preparo: o relógio segue valendo nos estados Aberto e Minimizado.

### Transições

| De | Ação | Para | O que acontece |
| :-- | :-- | :-- | :-- |
| Nenhum | "Mão na massa" na Bancada | Aberto | Se houver itens por separar, o aviso pergunta antes ("Separar os itens" ou "Começar assim mesmo"). O preparo começa no passo 1 |
| Aberto | "<" (Minimizar preparo) | Minimizado | Leva à Estante, sem confirmar. Passo, timer, notificação e alarme continuam |
| Aberto | Voltar do Android | Minimizado | O mesmo que o "<" |
| Aberto | "X" (Encerrar preparo) | Nenhum | Abre "Sair do preparo?". Confirmando, encerra e volta à Bancada com a mesma escala |
| Aberto | "Concluí este passo" no último passo | Nenhum | Conclui a receita e troca a tela por "Receita pronta!" |
| Minimizado | Toque no mini card | Aberto | Abre no passo e no relógio em que estava. Se o alarme tocava, ele para |
| Minimizado | "Mão na massa" da mesma receita | Aberto | Retoma com a escala que o preparo já tinha, sem perguntar nada |
| Minimizado | Botão verde (✓) do mini card | Minimizado | Conclui o passo sem abrir o preparo |
| Minimizado | ✓ no último passo | Nenhum | Conclui a receita e abre "Receita pronta!" por cima da aba |
| Aberto ou Minimizado | "Mão na massa" de outra receita | O mesmo | Abre o modal "Já tem um preparo em andamento". Nada muda até a pessoa escolher |
| Aberto ou Minimizado | "Encerrar e começar este", no modal | Aberto (outra receita) | Encerra o antigo e segue o fluxo normal da receita nova |
| Aberto ou Minimizado | "Voltar ao preparo", no modal | Aberto | Retoma o preparo ativo |
| Aberto ou Minimizado | Receita editada, na lixeira ou apagada | Nenhum | Encerra e mostra um aviso |
| Aberto ou Minimizado | Sair da conta ou excluí-la | Nenhum | Encerra, sem aviso |

Com o modal "Sair do preparo?" ou a gaveta do conversor abertos, o voltar do Android não minimiza: ele fecha o que está aberto (no modal, equivale a "Continuar preparando").

## Iniciar e retomar

- **Iniciar:** "Mão na massa" na Bancada, com o preparo na escala escolhida. O primeiro passo começa com o timer parado: nada começa sozinho.
- **Retomar:** o mini card e o botão "Mão na massa" da mesma receita abrem o preparo onde ele parou. Abrir a Bancada de uma receita que já está em andamento não pergunta nada.
- **Retomar pela Estante e pelas Trocas:** o mini card aparece acima da barra de abas na Estante, no Guia de trocas e na Calculadora. No Perfil ele não aparece.
- **Mesma receita editada:** se a receita mudou desde que o preparo começou e a pessoa abre a tela do preparo, o preparo antigo é encerrado, um novo começa e o aviso "A receita mudou. O preparo foi encerrado." aparece.
- **Link direto para outra receita:** quem chega à tela do preparo por um link, sem passar pela Bancada, e já tem um preparo de outra receita vê o aviso "Já tem um preparo em andamento. Volte a ele ou encerre para começar outro." e volta à Bancada.

## Mini card

Mostra "2/6", a receita, "Passo 2 · Sove a massa", o relógio e uma barra de segmentos, um por passo. Passo sem timer mostra "Sem timer", e timer pausado mostra "pausado". Quando o tempo acaba, vira um aviso coral: "Tempo! {passo}" e "Toque para voltar ao preparo". O toque no card (inclusive em "Tempo!") volta ao preparo e silencia o toque do alarme.

São dois botões para o leitor de tela: o card ("Preparo em andamento…") e o ✓ ("Concluir passo N: {passo}", ou "Concluir receita" no último).

## Gaveta do conversor

O botão da calculadora, entre "Passo anterior" e "Concluí este passo", abre a gaveta do conversor sem sair da rota e sem mexer no passo, no timer ou na tela ligada. Ela mostra o selo do timer ("09:42 rodando" ou "pausado"; vira coral com "Tempo!" quando acaba) e usa as regras de [`medidas.md`](medidas.md#na-gaveta-do-mão-na-massa).

## O que é guardado, e onde

| O quê | Onde | Duração |
| :-- | :-- | :-- |
| Receita, escala, passos (título e duração), passo atual, timer, se está minimizado | Na memória do app (`active-prep.ts`) | Até encerrar, concluir ou fechar o app |
| Marcações do "Separe na bancada" | Na memória (`use-checklist.ts`) | O preparo encerrado ou concluído as zera |
| Aviso do fim do passo | Notificação local agendada no sistema | Até o horário do fim, ou até ser cancelada |

Os passos guardados são um retrato do momento em que o preparo começou: editar a receita depois não muda o preparo, mas encerra-o (ver abaixo). **Nada vai para o banco, o armazenamento seguro nem a nuvem.**

### Limitação: o app fechado perde o preparo

Se o app for fechado, ou o sistema o encerrar, o preparo some. Ao reabrir, a Bancada recomeça do passo 1. A notificação já agendada continua valendo no sistema e ainda pode tocar no horário.

## Quando o preparo é encerrado

- "X" confirmado.
- Concluir o último passo, na tela ou pelo ✓ do mini card.
- "Encerrar e começar este", no modal de outra receita.
- Sair da conta ou excluí-la.
- Receita editada, movida para a lixeira ou apagada (também pela sincronização). O `PreparoVigia`, no layout raiz, ouve as mudanças de receitas e confere o banco só quando alguém avisa que algo mudou. Avisos: "A receita mudou. O preparo foi encerrado." ou "A receita não está mais disponível. O preparo foi encerrado."

Encerrar cancela a notificação agendada, o toque e a vibração do alarme e zera as marcações dos ingredientes da receita.

## Ao concluir

Concluir o último passo encerra o preparo (limpa tudo, como acima) e abre "Receita pronta!" com a receita, a escala usada e o tempo real, contado do início do preparo (o tempo com o preparo minimizado conta). Sem esse dado, o resumo cai no tempo previsto da receita. Pela tela do preparo, a rota é trocada (`replace`); pelo mini card, a tela abre por cima da aba. O próximo preparo sempre começa no passo 1.

## Pendente

- **Passo "Sem timer" no mini card (#52, #56).** O app já mostra "Sem timer" no lugar do relógio, mas o desenho desse estado ainda não existe no protótipo.
- **Rodar o protótipo (#56).** O fluxo H foi conferido pelos nomes e posições no Figma, mas ainda não rodou como protótipo.
- **Guardar o preparo no aparelho.** Hoje o app fechado perde o preparo. Se isso incomodar na cozinha, avaliar guardá-lo só no aparelho (sem nuvem), o que exigiria uma tabela ou chave nova.
