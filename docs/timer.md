# Timer por etapa (RF12)

Os passos com duração cadastrada (`duracao_seg`) ganham um cronômetro regressivo no modo Mão na massa. Passos sem duração mostram "Sem timer neste passo".

> **Planejado (v1.5):** com o preparo minimizado ("<"), o timer continua e o fim do passo avisa também pelo mini card; a regra "sair do preparo desmonta o timer" vale só ao encerrar ou concluir. Ver [`preparo-ativo.md`](preparo-ativo.md).

## Peças

Tudo fica em `src/features/cook-mode/`.

| Arquivo | O que faz |
| --- | --- |
| `timer.ts` | Lógica pura: estados `parado`, `rodando`, `pausado` e `terminado`; `iniciar`, `pausar`, `retomar`, `reiniciar`, `atualizar`; formatação do relógio e dos textos. Recebe `agora` como argumento, sem ler o relógio |
| `timer-notifications.ts` | Única porta de entrada do `expo-notifications`: handler em primeiro plano, canal do Android, permissão, agendar e cancelar |
| `timer-feedback.ts` | Toque, vibração e háptico do fim do tempo, em repetição |
| `use-step-timer.ts` | Liga as três coisas à tela |
| `components/timer-ring.tsx`, `timer-controls.tsx`, `timer-finished.tsx`, `step-panel.tsx` | Anel, controles, estado "Tempo!" e o card do passo que escolhe entre eles |

## Decisões

- **Um timer por vez, preso ao passo.** A tela cria o `StepPanel` com `key` do passo. Trocar de passo (avançar, voltar), sair do preparo ou concluir a receita desmonta o timer, que cancela o aviso agendado e a vibração. O passo novo começa parado.
- **Só inicia com Play.** Nada começa sozinho.
- **Relógio por horário, não por ticks.** Ao iniciar, o timer guarda `fimEm = agora + restante`. A tela recalcula o restante com `Date.now()` a cada 250 ms enquanto roda e ao voltar do segundo plano (`AppState` em `active`). Por isso o tempo continua certo com o app em segundo plano ou a tela travada.
- **Dois sons.** Com o app em segundo plano, o aviso é uma notificação local agendada para `fimEm`, com o som padrão do sistema. Com a tela do preparo aberta, `timer-feedback.ts` toca o toque `assets/sons/toque-timer.wav` (`expo-audio`) em loop, até a pessoa reiniciar, sair do passo ou passarem 30 s. Para trocar o toque, substitua o arquivo mantendo o nome. No iOS ele toca mesmo no modo silencioso.
- **Alarme em repetição.** Ao zerar, o toque, a vibração e o háptico repetem até a pessoa reiniciar o timer, trocar de passo ou sair, ou até passar 1 min. No Android o padrão de vibração (`Vibration.vibrate(padrão, true)`) repete sozinho; no iOS a vibração do sistema é fixa, então o háptico `Haptics.notificationAsync(Warning)` se repete a cada 1,5 s. Se o tempo acabou com o app em segundo plano há mais de 10 s, ao voltar o aparelho fica quieto: a notificação já avisou.
- **Permissão no primeiro Play.** `pedirPermissao()` só é chamada ao tocar em Play, nunca ao abrir o app. Se for negada, o timer segue funcionando dentro do app e a tela mostra, uma vez por preparo, "Notificações desligadas: você não será avisado com o app em segundo plano."
- **Falhas não derrubam a tela.** Notificação, vibração e háptico ficam em `try/catch`. Na web não há notificação agendada, então esses módulos não fazem nada e o aviso de permissão aparece.
- **Mensagem do "Tempo!".** "Os {duração} acabaram. {orientação}". Os passos não têm campo de orientação no banco nem no catálogo, então vale o texto padrão "Confira como está e conclua o passo quando estiver pronto." Quando existir esse campo, ele entra como segundo argumento de `mensagemDeFim`.
- **Fora do escopo:** vários timers, timer que continua ao trocar de passo, guardar timer no banco, "adiar".

## Como testar notificações no Expo Go

1. `npm start` e abra no Expo Go (Android ou iOS). As notificações locais funcionam no Expo Go; push remoto não é usado.
2. Cadastre uma receita com um passo de 1 minuto (o formulário aceita minutos) e abra o Mão na massa.
3. Toque em Play. No primeiro Play o sistema pede permissão para notificar.
4. Mande o app para o segundo plano: a notificação "Tempo!" deve chegar no horário. Volte e confira que a tela já está em "Tempo!".
5. Pause, ou toque em "Concluí este passo", antes do fim: nenhuma notificação deve chegar depois.
6. Para ver o aviso discreto, negue a permissão (ou desligue as notificações do Expo Go nos ajustes) e toque em Play.
