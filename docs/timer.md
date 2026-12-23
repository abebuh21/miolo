# Timer por etapa (RF12)

Os passos com duração cadastrada (`duracao_seg`) ganham um cronômetro regressivo no modo Mão na massa. Passos sem duração mostram "Sem timer neste passo".

O timer pertence ao **preparo em andamento**, não à tela: minimizar o Mão na massa (o "<" do topo) não o interrompe. Veja "Preparo em andamento" mais abaixo.

## Peças

Tudo fica em `src/features/cook-mode/`.

| Arquivo | O que faz |
| --- | --- |
| `timer.ts` | Lógica pura: estados `parado`, `rodando`, `pausado` e `terminado`; `iniciar`, `pausar`, `retomar`, `reiniciar`, `atualizar`; formatação do relógio e dos textos. Recebe `agora` como argumento, sem ler o relógio |
| `timer-notifications.ts` | Única porta de entrada do `expo-notifications`: handler em primeiro plano, canal do Android, permissão, agendar e cancelar |
| `timer-feedback.ts` | Toque, vibração e háptico do fim do tempo, em repetição |
| `active-state.ts` | Estado puro do preparo (receita, passos, passo atual, minimizado, timer, aviso agendado) e as transições: iniciar, avançar, voltar, minimizar, retomar. Também compara a receita de agora com a do início |
| `active-prep.ts` | O repositório do preparo, fora do React: guarda o estado, tem o único intervalo de 250 ms e liga o timer às notificações e ao alarme. É quem inicia, pausa e reinicia o timer, troca de passo, encerra e conclui |
| `use-active-prep.ts` | Leituras por `useSyncExternalStore`: a visão estável (`usePreparoAtivo`, `usePreparoMinimizado`) e o relógio do passo (`useRelogioDoPasso`) |
| `use-step-timer.ts` | Hook fino que entrega ao `StepPanel` o relógio e as ações do passo atual |
| `preparo-vigia.tsx` | No layout raiz: encerra o preparo se a receita mudar ou se a sessão acabar |
| `components/timer-ring.tsx`, `timer-controls.tsx`, `timer-finished.tsx`, `step-panel.tsx` | Anel, controles, estado "Tempo!" e o card do passo que escolhe entre eles |
| `components/outro-preparo-modal.tsx`, `voltar-ao-preparo.ts` | O modal "Já tem um preparo em andamento" (sobre o `ConfirmModal`) e a navegação de voltar ao preparo, comum a ele e ao mini card |
| `components/converter-drawer.tsx`, `timer-seal.tsx`, `drawer-ingredients.ts` | A gaveta do conversor do Mão na massa, o selo do timer no alto dela e a lista de ingredientes da receita que a gaveta oferece |
| `components/mini-card.tsx`, `mini-card-tabs.tsx` | O card que flutua acima da barra de abas com o preparo minimizado, e a regra de em quais abas ele aparece |

## Decisões

- **Um timer por vez, preso ao passo.** O timer do passo atual vive em `active-prep.ts`. Trocar de passo (avançar, voltar), encerrar o preparo ou concluir a receita cancela o aviso agendado, o toque e a vibração. O passo novo começa parado. Fechar ou minimizar a tela **não** cancela nada.
- **Só inicia com Play.** Nada começa sozinho.
- **Relógio por horário, não por ticks.** Ao iniciar, o timer guarda `fimEm = agora + restante`. O repositório recalcula o restante com `Date.now()` a cada 250 ms, com um único intervalo que só existe enquanto o timer roda, e ao voltar do segundo plano (`AppState` em `active`). Só a tela do preparo e o mini card assinam o relógio; o resto do app não renderiza a cada tique. Por isso o tempo continua certo com o app em segundo plano ou a tela travada.
- **Dois sons.** Com o app em segundo plano, o aviso é uma notificação local agendada para `fimEm`, com o som padrão do sistema. Com o app aberto, em qualquer tela (inclusive com o preparo minimizado), `timer-feedback.ts` toca o toque `assets/sons/toque-timer.wav` (`expo-audio`) em loop, até a pessoa agir ou passarem 60 s. Tocar no mini card em "Tempo!" também silencia o toque. Para trocar o toque, substitua o arquivo mantendo o nome. No iOS ele toca mesmo no modo silencioso.
- **Alarme em repetição.** Ao zerar, o toque, a vibração e o háptico repetem até a pessoa reiniciar o timer, trocar de passo, voltar ao preparo ou encerrá-lo, ou até passar 1 min. No Android o padrão de vibração (`Vibration.vibrate(padrão, true)`) repete sozinho; no iOS a vibração do sistema é fixa, então o háptico `Haptics.notificationAsync(Warning)` se repete a cada 1,5 s. Se o tempo acabou com o app em segundo plano há mais de 10 s, ao voltar o aparelho fica quieto: a notificação já avisou. O anúncio "Tempo!" para o leitor de tela acontece uma vez, no momento em que o tempo acaba, em qualquer tela.
- **Permissão no primeiro Play.** `pedirPermissao()` só é chamada ao tocar em Play, nunca ao abrir o app. Se for negada, o timer segue funcionando dentro do app e a tela mostra, uma vez por preparo, "Notificações desligadas: você não será avisado com o app em segundo plano."
- **Falhas não derrubam a tela.** Notificação, vibração e háptico ficam em `try/catch`. Na web não há notificação agendada, então esses módulos não fazem nada e o aviso de permissão aparece.
- **Mensagem do "Tempo!".** "Os {duração} acabaram. {orientação}". Os passos não têm campo de orientação no banco nem no catálogo, então vale o texto padrão "Confira como está e conclua o passo quando estiver pronto." Quando existir esse campo, ele entra como segundo argumento de `mensagemDeFim`.
- **Fora do escopo:** vários timers, timer que continua ao trocar de passo, guardar timer no banco, "adiar".

## Preparo em andamento

Os estados, as transições e o que é guardado estão em [`preparo-ativo.md`](preparo-ativo.md). Aqui ficam os detalhes que tocam o timer.

O Mão na massa deixou de ser uma tela que se descarta ao sair: o estado do preparo (receita, escala, passos, passo atual, timer) fica em `active-prep.ts`, fora da árvore de componentes, e existe um preparo por vez.

- **"<" minimiza.** Leva à Estante e mantém tudo: passo, timer, notificação agendada e alarme. O mini card aparece acima da barra de abas, só na Estante, no Guia de trocas e na Calculadora.
- **"X" encerra**, depois de confirmar ("Sair do preparo?"): cancela os avisos e o alarme, zera os ingredientes marcados e volta à Bancada.
- **Voltar do Android minimiza**, como o "<". Na tela "pronta" ele continua levando à Estante.
- **Retomar:** o mini card e o botão "Mão na massa" da mesma receita abrem o preparo no passo e no relógio em que ele estava, sem recomeçar. O botão usa a escala que o preparo já tinha, não a da Bancada.
- **Outra receita:** com um preparo ativo, tocar em "Mão na massa" na Bancada de outra receita abre o modal "Já tem um preparo em andamento" ("{Receita ativa} está no passo N de M. Volte a ele ou encerre para começar o {Receita nova}."), por cima da Bancada. Só abrir a Bancada de outra receita não mostra nada. "Voltar ao preparo" retoma o preparo ativo, como o mini card. "Encerrar e começar este" encerra o antigo (cancela avisos e alarme e zera as marcações de ingredientes da receita antiga) e segue o fluxo normal da receita nova, inclusive o aviso de itens por separar. O botão voltar do Android e o toque no fundo não encerram nada: o voltar só fecha o modal. Se o preparo acabar com o modal aberto, ele fecha sozinho. Mesma receita com outra escala continua retomando direto, sem perguntar. Quem chega à tela do preparo por um link, sem passar pela Bancada, só vê um aviso e volta à Bancada.
- **Gaveta do conversor:** o botão da calculadora, entre "Passo anterior" e "Concluí este passo", abre uma gaveta ("Conversor") colada ao rodapé, com a margem lateral de 20 px das folhas (`layout.sheetPadding`, a mesma da Foto de perfil, do Cálculo reverso e da escolha de ingrediente). Ela mostra os ingredientes da receita ("DA RECEITA", em chips) que têm densidade conhecida: ficam de fora os sem densidade, os em `un`, `pitada` e "a gosto". O primeiro vem selecionado, e cada chip preenche o campo e a unidade com a quantidade da receita na escala do preparo e na unidade da receita (g, ml, xícara ou colher). Daí em diante é o conversor da Calculadora (campo, unidades, as quatro caixas e a nota de valores aproximados), sem a "Referência rápida" nem a busca de ingrediente. Nada é lembrado: cada abertura recomeça do primeiro ingrediente. Abrir e fechar não mexe no passo, no timer nem na tela ligada. Fecha arrastando a barrinha do topo (`SheetHandle`, 48 × 5 px, centralizada, rótulo "Fechar") para baixo (tocar nela também fecha), pelo toque no fundo e pelo voltar do Android, e o foco do leitor de tela volta ao botão da calculadora (ao abrir, vai para o título).
- **Selo do timer na gaveta:** "09:42 rodando" ou "09:42 pausado" vêm do repositório, sem mexer no timer; passo sem timer ou com timer parado não mostra o selo. Quando o tempo acaba com a gaveta aberta, o selo vira coral com "Tempo!"; a tela do preparo por baixo já mostra o aviso e o alarme toca como sempre. O selo não é região viva: o leitor de tela não o lê a cada segundo.
- **Tela ligada:** `expo-keep-awake` fica só na tela do preparo; minimizar solta a tela.
- **Mini card:** "2/6", receita, "Passo 2 · Sove a massa" e o relógio; passo sem timer mostra "Sem timer", timer pausado mostra "pausado". Quando o tempo acaba, vira o aviso "Tempo! {passo}", com "Toque para voltar ao preparo". O fundo do aviso é o coral `morango`, o mesmo do botão "+" da barra. O botão verde (✓) é um atalho: conclui o passo sem abrir o preparo, e no último passo conclui a receita e abre a tela "pronta". O resto do card, inclusive a barra de segmentos, volta ao preparo. São dois botões para o leitor de tela: "Preparo em andamento…" e "Concluir passo N: {passo}" ("Concluir receita" no último).
- **Encerrado sozinho:** a receita editada, movida para a lixeira ou apagada encerra o preparo com um aviso ("A receita mudou. O preparo foi encerrado." ou "A receita não está mais disponível. O preparo foi encerrado."). O `PreparoVigia` ouve `recipes-changes.ts`, o mesmo canal do formulário, da lixeira e da sincronização, e confere a receita no banco só quando alguém avisa que algo mudou. Sair da conta ou excluí-la também encerra o preparo.

### Limitação: o app fechado perde o preparo

Nada do preparo é gravado (nem no SQLite, nem no SecureStore, nem na nuvem). Se o app for fechado ou o sistema o encerrar, o preparo some: ao reabrir, a Bancada começa do passo 1. A notificação já agendada para o fim do passo continua valendo no sistema e ainda pode tocar no horário, mesmo sem o preparo na tela.

## Como testar notificações no Expo Go

1. `npm start` e abra no Expo Go (Android ou iOS). As notificações locais funcionam no Expo Go; push remoto não é usado.
2. Cadastre uma receita com um passo de 1 minuto (o formulário aceita minutos) e abra o Mão na massa.
3. Toque em Play. No primeiro Play o sistema pede permissão para notificar.
4. Mande o app para o segundo plano: a notificação "Tempo!" deve chegar no horário. Volte e confira que a tela já está em "Tempo!".
5. Pause, ou toque em "Concluí este passo", antes do fim: nenhuma notificação deve chegar depois.
6. Com o timer rodando, toque em "<": o mini card aparece na Estante com o relógio andando. Espere o fim com o app aberto (o toque e a vibração começam e o card vira "Tempo!") e, em outra tentativa, com o app em segundo plano (a notificação chega). Toque no card: o preparo abre em "Tempo!" e o toque para.
7. Para ver o aviso discreto, negue a permissão (ou desligue as notificações do Expo Go nos ajustes) e toque em Play.
8. Com um preparo ativo (pode estar minimizado), abra a Bancada de outra receita e toque em "Mão na massa": o modal "Já tem um preparo em andamento" aparece. "Voltar ao preparo" abre o preparo ativo. Em outra tentativa, "Encerrar e começar este" encerra o antigo (o mini card some) e abre o novo. O voltar do Android só fecha o modal.
9. No preparo, toque no botão da calculadora, com o timer rodando: a gaveta abre com o selo "mm:ss rodando" andando e o primeiro ingrediente da receita preenchido. Troque de ingrediente e de unidade, feche (arrastando a barrinha, toque no fundo e voltar do Android) e confira que o timer seguiu. Pause e confira "pausado". Deixe o tempo acabar com a gaveta aberta: o selo vira "Tempo!" e o alarme toca. Repita com a receita em ×2 e com fonte grande.
