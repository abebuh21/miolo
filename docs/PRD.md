# **Documento de Requisitos de Software (PRD / SRS)**

**Projeto:** Miolo \- Caderno de Receitas e Modo Mão na Massa (App de Panificação e Culinária Caseira)  
**Plataforma:** Mobile (Android / iOS via React Native & Expo Go)  
**Versão:** 1.5 (MVP, alinhada ao design final no Figma)

## **Registro de alterações (v1.4 → v1.5)**

| Tema | Mudança |
| :---- | :---- |
| Navbar | A barra inferior passa a ter **quatro abas**, sem rótulos visíveis: Estante, Trocas, Calculadora e Perfil, com o botão "+" no centro. O avatar sai do cabeçalho: o Perfil abre pela barra (RF01, RF10, RF17). Telas de pilha (Editar perfil, Alterar senha, Lixeira, Termos, Privacidade, Bancada, formulário e preparo) continuam sem a barra e com "Voltar". Ver [`rotas.md`](rotas.md). |
| Medidas caseiras | Novo seletor "Original / Medidas caseiras" na Bancada (RF25), com regras e tabela de densidades em [`medidas.md`](medidas.md). |
| Calculadora | Nova **aba Calculadora**, o conversor de medidas, com escolha de ingrediente e valor inválido (RF26). |
| Atalho no Mão na massa | Botão da calculadora e gaveta do conversor no preparo (RF27). |
| Preparo em andamento | Sair do Mão na massa **deixa de descartar tudo**: "<" minimiza e "X" encerra. O preparo continua em segundo plano, com mini card e modal "Já tem um preparo em andamento" (RF28; muda RF11 a RF14, RF19 e RN09). Ver [`preparo-ativo.md`](preparo-ativo.md). |
| Modo de preparo | A Bancada lista os passos, e o botão "Mão na massa" fica fixo no rodapé (RF29). |
| Vídeo da receita | Card "Assistir ao vídeo" na Bancada, quando a receita tem link (RF30). |
| Perfil | O texto de RF17 volta ao que o app tem: a tela de edição só tem foto, nome e e-mail. "Sobre você" e "Seu jeito de cozinhar" saíram. |
| Catálogo e trocas | 10 categorias de receita, 132 receitas e 73 trocas em 11 categorias (RF01 a RF03, RF10). |
| Tempo da receita pronta | A tela "Receita pronta!" mostra o tempo real do preparo; sem ele, o previsto (RF20). |
| Fluxos do protótipo | O Figma ganha os fluxos G (Medidas caseiras e calculadora) e H (Preparo em andamento) (seção 6). |
| RN09 | **Reescrita:** o preparo pode ficar em andamento; "X" descarta; concluir limpa. A regra "sair descarta tudo" da v1.3 está superada. |

## **Registro de alterações (v1.3 → v1.4)**

| Tema | Mudança |
| :---- | :---- |
| Conta na nuvem | Decidido: **conta na nuvem com Firebase** (plano Spark), entregue em etapas (issue #31). O app continua funcionando offline e sem conta. Desenho em [`nuvem.md`](nuvem.md). |
| Login na nuvem | Cadastro, login, recuperação e troca de senha e exclusão de conta pelo Firebase Authentication, com sessão offline e pergunta antes de levar para a conta as receitas criadas sem conta (RF21). |
| Sincronização | Na conta na nuvem, receitas, lixeira, exclusões definitivas e salvas do catálogo sincronizam entre aparelhos (RF22). |
| Exclusão dos dados | Excluir a conta apaga também os dados da nuvem, e exige conexão (RF23). |
| Documentos legais | Termos de uso e Política de privacidade dentro do app e em páginas públicas (RF24). |
| Tamanho das receitas | Os textos do formulário passam a ter tamanho máximo, e a receita aceita até 100 ingredientes e 100 passos (RF03). |

## **Registro de alterações (v1.2 → v1.3)**

| Tema | Mudança |
| :---- | :---- |
| Sair do preparo | Novo modal **"Sair do preparo?"** no Modo Mão na Massa: ao tocar no X (ou no voltar do Android), o app pede confirmação, com "Continuar preparando" como ação principal e "Sair do preparo" como secundária. Sair descarta o progresso e o timer em andamento (RF19, RN09). |
| Conclusão da receita | Nova tela **"Receita pronta!"** ao concluir o último passo: mascote comemorando, confete, resumo (rendimento, passos e tempo total) e ações "Voltar para a estante" e "Ver receita" (RF20). |
| Mascote | Nova versão **comemorando** (olhos felizes, boca aberta e chapéu de festa, sem braços), componente `Mascote/Comemorando` (seção 7.5). |
| Fluxo de telas | O fluxo C passa a ter 6 telas (C1 a C6): entram C5 (modal de saída) e C6 (receita pronta). |
| Stack | Sem mudança de dependências: a comemoração usa `react-native-reanimated` e `expo-haptics`, já previstos. |

## **Registro de alterações (v1.1 → v1.2)**

| Tema | Mudança |
| :---- | :---- |
| Tela inicial (splash) | Nova abertura animada: o mascote entra, dá uma piscadinha e o nome "Miolo" pula na tela, seguindo para o Login (RF15). |
| Conta | Novas telas de **Login** e **Cadastro** (nome, e-mail, senha), com opção "Continuar sem conta" (RF16). |
| Perfil | Nova tela **Meu perfil**: foto de perfil (tirar foto, galeria, ícone ou remover), dados pessoais e preferências de cozinha. **Foto de capa não será adaptada na v1.2** (RF17). |
| Lixeira | A exclusão deixa de ser definitiva: receitas vão para a **Lixeira** por 30 dias, podendo ser restauradas ou excluídas de vez. Inclui estado vazio e modal "Excluir de vez?" (RF04, RF18, RN05). O botão passa a se chamar "Mover para a lixeira". |
| Formulário de receita | Ingredientes e passos podem ser removidos individualmente (ícone de lixeira), **mantendo no mínimo 1 de cada**; no último, o botão fica desabilitado com a legenda "Mínimo de 1…" (RF03, RN07). |
| Fluxo de telas | Protótipo reorganizado em 5 fluxos (A Entrada, B Estante e Trocas, C Preparo, D Criar/editar/excluir, E Perfil e Lixeira). |
| Stack | `expo-image-picker` volta para o MVP (foto de perfil); entram armazenamento seguro de sessão e `expo-secure-store`. |

## **Registro de alterações (v1.0 → v1.1)**

| Tema | Mudança |
| :---- | :---- |
| Foto de capa | Removida do MVP. No lugar dela, cada receita tem um **ícone ilustrado**: o usuário escolhe 1 de 10 ícones de categoria (Pães, Tortas, Bolos, Doces, Fit, Primeiros passos, Massas, Salgados, Sopas e caldos, Outros) e as receitas nativas usam ícones específicos (biblioteca de 132). |
| Guia de Trocas | Cada ingrediente do guia tem um ícone próprio (biblioteca de 73). Filtros por categoria e busca. |
| Edição e exclusão | Nova tela "Editar receita" e novo componente de **modal de confirmação** para excluir. |
| Minhas Receitas | Abas Catálogo / Minhas Receitas com contador, selos "Do catálogo" e "Criada por você", aviso de proteção e estado vazio. |
| Cálculo reverso | Detalhado como fluxo próprio (tenho na despensa → fator de escala → novo rendimento → resto da receita). |
| Fim do timer | Estado "Tempo!" especificado (som, vibração, reiniciar). |
| Identidade visual | Paleta, tipografia (Caprasimo, Baloo 2, Super Water) e **logo** formalizados (seção 7). |
| Stack | `expo-image-picker` sai do MVP; entram `expo-font` e `react-native-svg`. |

# **1\. Visão Geral do Produto**

## **1.1 Objetivo**

Desenvolver um aplicativo mobile offline-first voltado para panificação e culinária caseira (pães, tortas, bolos, doces e pratos do dia a dia), que transforme receitas extraídas de vídeos ou anotações dispersas em fichas técnicas confiáveis, com cálculo dinâmico de proporções e um modo de execução passo a passo inspirado em aplicativos de treino (timers guiados de foco único).

## **1.2 Problema Resolvido**

* **Falta de padronização e rendimento:** Vídeos curtos de receitas frequentemente omitem o rendimento exato e oscilam nas unidades de medida, dificultando o planejamento de lotes maiores ou menores.  
* **Desperdício ou falta de ingredientes:** Cozinheiros caseiros precisam recalcular toda a receita manualmente quando possuem uma quantidade limitada de um ingrediente base (ex.: menos farinha ou manteiga que o pedido).  
* **Fricção durante o preparo:** Acompanhar vídeos em loop enquanto se está com as mãos sujas de massa exige tocar na tela repetidamente para pausar, voltar e conferir etapas e tempos.

## **1.3 Público-Alvo**

Pessoas que cozinham e assam em casa para si ou para a família, consumindo receitas da internet e buscando organização, precisão nas medidas e praticidade na bancada.

## **1.4 Escopo e Limitações do MVP**

* **Incluído:** Catálogo local com receitas nativas (curadoria do app) e seção "Minhas Receitas" (receitas criadas pelo usuário ou salvas do catálogo), cadastro e edição com rendimento obrigatório e ícone de categoria, exclusão com lixeira de 30 dias, conta e perfil de usuário, escalonamento direto por rendimento, cálculo reverso por ingrediente disponível, checklist interativo de separação de ingredientes (mise en place), guia de substituições culinárias comuns e modo de execução passo a passo com timers sequenciais.  
* **Fora do escopo (v1.0 a v1.2):** Execução simultânea de múltiplas receitas distintas, sugestão automática de substituições via IA, registro de histórico pós-fornada (carimbos/avaliações) e **foto de capa enviada pelo usuário** (substituída por ícones no MVP; candidata a versão futura). A foto de **perfil** entra na v1.2.
* **Entra na v1.2:** conta de usuário (login, cadastro e perfil), lixeira com restauração e tela inicial animada. **Continua fora do escopo:** sincronização em nuvem.
* **Passa a entrar (v1.4):** conta na nuvem com sincronização das receitas, em etapas (seção 8).  
* **Entra na v1.5:** medidas caseiras, Calculadora, preparo em andamento (minimizar e retomar), modo de preparo e vídeo na Bancada.

# **2\. Requisitos Funcionais (RF)**

## **2.1 Catálogo e Gerenciamento de Receitas**

* **RF01 — Listar Receitas (Estante):** O sistema deve exibir na tela inicial duas guias, "Catálogo" (receitas nativas) e "Minhas Receitas" (receitas cadastradas pelo usuário e receitas nativas salvas por ele), esta última com contador de itens. As receitas devem ser apresentadas em cards contendo **ícone ilustrado**, título, categoria, nível da receita (Fácil, Médio ou Difícil) e rendimento base. Em "Minhas Receitas", cada card traz um selo de origem: "Do catálogo" ou "Criada por você". A tela exibe ainda o título "Receitas para assar hoje" e o aviso: "Receitas do catálogo não mudam! Você pode tirá-las daqui, mas só as suas podem ser editadas ou excluídas." A navegação inferior (v1.5) tem **quatro abas**, sem rótulos visíveis (o nome fica para o leitor de tela): Estante, Trocas, Calculadora e Perfil, com o botão "+" (nova receita) no centro. A aba ativa tem o ícone em creme e um pontinho embaixo. O cabeçalho não mostra mais o avatar.  
* **RF01.1 — Estado vazio:** Quando "Minhas Receitas" não tiver itens, exibir a mensagem "Seu caderno está vazio" com texto de apoio e dois botões: "Explorar o catálogo" e "Criar minha receita".  
* **RF01.2 — Ícones das receitas:** Receitas nativas usam um ícone específico do tema da receita (biblioteca de 132 ícones, ex.: pão de leite, bolo de cenoura, torta de limão, brigadeiro). Receitas criadas pelo usuário usam o ícone da categoria escolhida no cadastro (RF03).  
* **RF02 — Filtrar e Buscar Receitas:** O usuário deve poder filtrar receitas por categoria (Todas, Pães, Tortas, Bolos, Doces, Fit, Primeiros passos, Massas, Salgados, Sopas e caldos, Outros) por meio de chips e buscar pelo nome da receita ("Buscar receitas" no catálogo e "Buscar nas minhas receitas" na outra aba).  
* **RF03 — Cadastrar Nova Receita:** O sistema deve fornecer um formulário estruturado, dividido em três etapas (1 · Dados, 2 · Ingredientes, 3 · Passos), contendo:  
  * Dados gerais: Título (obrigatório), **Ícone e categoria (obrigatório)** e Link do vídeo de referência (opcional). O ícone é escolhido entre 10 opções padrão, correspondentes às categorias Pães, Tortas, Bolos, Doces, Fit, Primeiros passos, Massas, Salgados, Sopas e caldos e Outros, em duas fileiras de cinco. Não há envio de foto no MVP.  
  * Rendimento Base (obrigatório): Quantidade numérica (ex.: 8\) e Unidade de rendimento (ex.: "pães", "fatias", "forma média"), com texto de ajuda: "É a partir dele que o app escala e recalcula tudo."  
  * Lista de Ingredientes: Nome (obrigatório), quantidade base, unidade de medida (g, ml, un, colher de sopa, colher de chá, xícara, pitada), indicador "Escala com o rendimento" e campo opcional "Substituto testado". Cada ingrediente tem um cabeçalho ("Ingrediente 1", "Ingrediente 2"…) com ícone de lixeira para removê-lo. A receita exige no mínimo 1 ingrediente (RN07).  
  * Lista de Passos (reordenável por arrastar): Título curto, instrução detalhada e duração opcional em minutos/segundos ("Sem timer" quando vazia). Cada passo também tem ícone de lixeira para removê-lo, com no mínimo 1 passo (RN07). Com um único ingrediente ou passo, o botão de remover fica desabilitado e a legenda "Mínimo de 1 ingrediente" / "Mínimo de 1 passo" explica o motivo.  
  * Ação principal: "Salvar em Minhas Receitas".  
  * **Limites (v1.4):** título até 60 caracteres, unidade do rendimento 40, link do vídeo 500, nome e substituto do ingrediente 80, título do passo 80 e instrução 2000; no máximo 100 ingredientes e 100 passos. Receitas já gravadas acima disso não são cortadas: o app pede para encurtar quando forem editadas.  
* **RF04 — Editar e Excluir Receitas:** O usuário pode editar qualquer campo ou excluir apenas as receitas criadas por ele mesmo.  
  * **Editar:** A tela "Editar receita" reaproveita o formulário do RF03 já preenchido, com o botão "Salvar alterações" e o aviso "As alterações valem só para esta receita. Receitas do catálogo não mudam."  
  * **Mover para a lixeira:** O botão "Mover para a lixeira" (na tela de edição) abre um modal de confirmação com o título "Mover para a lixeira?", um texto informando que a receita pode ser restaurada em até 30 dias e dois botões: "Mover para a lixeira" (ação destrutiva) e "Manter receita". A exclusão definitiva só acontece na Lixeira (RF18).  
  * As receitas nativas do aplicativo são protegidas contra edição e exclusão permanente, mas permitem o uso de escalonamento, cálculo reverso, checklist de *mise en place* e Modo "Mão na Massa", podendo ser removidas da seção "Minhas Receitas" caso tenham sido salvas previamente.  
* **RF05 — Salvar Receitas Nativas em "Minhas Receitas":** O sistema deve permitir que o usuário salve receitas nativas do catálogo em sua área pessoal para acesso rápido, sem alterar a receita original. Esses itens aparecem com o selo "Do catálogo".

## **2.1.1 Conta, Perfil e Lixeira (v1.2)**

* **RF15 — Tela inicial (Splash):** Ao abrir o app, exibir fundo Morango com o mascote do logo, o nome "Miolo" (Super Water) e o lema "Receitas para assar hoje". A animação dura cerca de 3 s: o mascote entra, dá uma piscadinha e as letras do nome pulam; em seguida o app segue para o Login (ou direto para a Estante se já houver sessão ativa). A animação deve respeitar a opção "reduzir movimento" do sistema, mostrando apenas o quadro final.  
* **RF16 — Login e Cadastro:**  
  * **Login:** título "Login", campos E-mail e Senha (com mostrar/ocultar), link "Esqueci minha senha", botão "Entrar", botão secundário "Continuar sem conta" e link "Criar conta". O mascote aparece com uma expressão diferente em cada tela, sobre fundo verde ou morango com utensílios de cozinha discretos.  
  * **Cadastro:** título "Criar conta", campos Nome, E-mail e Senha (mínimo de 8 caracteres), caixa de aceite de Termos de uso e Política de privacidade (obrigatória para habilitar o botão "Criar conta") e link "Já tem conta? Entrar".  
  * O nome do app aparece como assinatura no rodapé das duas telas. Mensagens de erro seguem o padrão: o que houve, por que e como corrigir.  
* **RF17 — Meu perfil:** Aba **Perfil** da barra de navegação (v1.5), sem botão "Voltar". Com conta, exibe avatar, nome, e-mail, o estado da sincronização e dois contadores ("Criadas por você" e "Salvas do catálogo"), um aviso de e-mail não confirmado quando houver, e as ações "Editar perfil", "Alterar senha", "Lixeira", "Termos de uso", "Política de privacidade", "Sair da conta" e "Excluir conta".  
  * **Editar perfil:** tela de pilha com "Alterar foto", Nome, E-mail (somente leitura, com a dica de que é o acesso e não muda ali) e "Salvar perfil". O app não tem mais "Sobre você" nem "Seu jeito de cozinhar".  
  * **Alterar foto:** sheet com "Tirar foto", "Escolher da galeria" e, havendo foto, "Remover foto".  
  * **Sem conta:** o Perfil mostra "Você está sem conta", o botão "Entrar ou criar conta", a Lixeira e os textos legais (RN08).  
  * **Foto de capa de perfil não será adaptada na v1.2.**  
* **RF18 — Lixeira:** Receitas movidas para a lixeira ficam guardadas por 30 dias.  
  * A tela "Lixeira" mostra o aviso "As receitas ficam aqui por 30 dias antes de serem apagadas de vez." e, em cada card, o tempo restante e as ações "Restaurar" e "Excluir de vez". Há ainda o botão "Esvaziar lixeira".  
  * **Excluir de vez:** abre modal "Excluir de vez?" informando que a receita ficará apagada para sempre, com os botões "Excluir de vez" (destrutivo) e "Manter na lixeira".  
  * **Estado vazio:** "A lixeira está vazia", com texto de apoio e o botão "Voltar ao meu caderno".  
  * Após 30 dias, a receita é apagada automaticamente na próxima abertura do app.
* **RF21 — Conta na nuvem (v1.4):** Com o serviço configurado, o cadastro e o login usam e-mail e senha no Firebase Authentication; sem configuração, vale a conta local.
  * **Offline:** quem já entrou continua logado sem internet. Cadastro, login, recuperação e troca de senha e exclusão de conta exigem conexão e avisam quando não há.
  * **Recuperar senha:** o link "Esqueci a senha" leva a uma tela que envia um link por e-mail, com a mesma resposta exista ou não a conta.
  * **Confirmação de e-mail:** o link é enviado no cadastro e não bloqueia nada; o Perfil mostra um aviso, com "Reenviar link".
  * **Receitas sem conta:** depois de entrar, o app pergunta uma vez se deve "Levar para a conta" ou "Deixar só no aparelho". Nada é levado nem apagado sem resposta.
  * A senha não é guardada no aparelho.
* **RF22 — Sincronização (v1.4):** Só para a conta na nuvem. O banco do aparelho continua sendo a base e tudo funciona offline.
  * Sincronizam as receitas criadas pela pessoa (inclusive a lixeira), as exclusões definitivas e as receitas do catálogo salvas. Foto de perfil e catálogo não sobem.
  * Automática, sem botão: roda ao abrir o app, ao voltar ao primeiro plano, 20 s depois da última edição e de novo depois de uma falha. Sem tempo real e sem segundo plano com o app fechado.
  * Conflito: vale a versão mudada por último; no empate, a da nuvem. Uma receita excluída de vez não volta.
  * O Perfil mostra o estado ("Sincronizado às 14:32", "Sincronizando...", "Sem conexão. Tentaremos de novo.", "Não foi possível sincronizar. Tentaremos de novo.") e quantas receitas ficaram só no aparelho por passarem dos limites.

* **RF23 — Exclusão total dos dados (v1.4):** Excluir a conta na nuvem apaga, mediante a senha, as receitas (inclusive a lixeira), as marcas de exclusão e as salvas guardadas na nuvem, o usuário do serviço de login e a conta, as receitas e a foto no aparelho em uso.
  * Exige conexão: sem ela, nada é apagado e o app explica por quê.
  * Se a exclusão falhar no meio, a conta continua, o aparelho não perde nada e a nuvem é reposta na próxima sincronização.
  * Outros aparelhos com a mesma conta saem dela e mantêm as receitas que já tinham.
* **RF24 — Termos de uso e Política de privacidade (v1.4):** Os dois textos abrem dentro do app, com ou sem sessão, a partir do Login, do Cadastro (inclusive da linha de aceite) e do Perfil, com versão, data e e-mail de contato. Há páginas públicas geradas dos mesmos textos. Ao criar a conta na nuvem, a versão aceita é anotada só no aparelho.

## **2.2 Calculadora Proporcional e Cálculo Reverso**

* **RF06 — Escalonamento por Rendimento:** Na Bancada da receita, a pergunta "Quanto você quer fazer?" apresenta um seletor de rendimento com o multiplicador (ex.: ×2) e a quantidade resultante (ex.: 16 pães, "receita base: 8"). Ao alterar, todos os ingredientes escalonáveis são recalculados proporcionalmente. A tela também mostra o nível e o tempo total (ex.: Fácil · 2 horas).  
* **RF07 — Cálculo Reverso por Ingrediente Disponível:** O usuário toca na quantidade de qualquer ingrediente escalonável (dica na tela: "Toque na quantidade para calcular pelo que você tem"). A tela "Cálculo reverso" pergunta "Quanto de farinha você tem?", recebe o valor em "Tenho na despensa" e exibe o **fator de escala** (ex.: ×0,3), o **novo rendimento** (ex.: ≈ 5 pães) e a lista "O resto da receita fica assim" com todos os demais ingredientes recalculados. Os botões são "Aplicar à receita" e "Cancelar".  
* **RF08 — Tratamento de Unidades Discretas:** Para ingredientes contáveis em unidades inteiras (ex.: ovos), o sistema deve exibir o valor proporcional acompanhado de orientação prática de arredondamento ou equivalência em gramas (ex.: "Ovos (0,6 un) → 30 g batido").

## **2.3 Preparação na Bancada (Mise en Place) e Substituições**

* **RF09 — Checklist Interativo de Ingredientes:** Sob o título "Separe na bancada" e com contador de progresso (ex.: 2 de 7), o usuário marca cada ingrediente conforme o separa, acionando uma animação de risco à mão e feedback tátil leve. O botão "Mão na massa" inicia o preparo; se ainda houver ingredientes sem marcar, o app mostra o que falta e oferece "Separar os itens" ou "Começar assim mesmo" (C7).  
* **RF10 — Guia de Substituições Culinárias:** O aplicativo disponibiliza uma aba dedicada ("Trocas", na barra de navegação) com o título "Faltou ingrediente? Dá para trocar.", busca ("Buscar por ingredientes") e filtros por categoria (Todas, Ovos, Laticínios, Gorduras, Farinhas, Fermentos, Açúcares, Chocolates, Frutas, Temperos e outros, Grãos e massas e Proteínas). Cada item é um card com **ícone do ingrediente**, a referência ("para cada 1 unidade", "para cada 100 g"), a troca sugerida com proporção e uma dica de uso (ex.: "Bolos e pães macios. Não serve para folhados."). A base local cobre 73 ingredientes, cada um com seu ícone. A aba fica na barra de navegação de quatro abas, sem rótulo visível.

## **2.4 Modo "Mão na Massa" (Execução Guiada)**

* **RF11 — Exibição em Foco Único:** Ao iniciar o preparo, o aplicativo apresenta um passo por vez em tela escura de alto contraste e tipografia ampliada, exibindo o nome da receita, a escala em uso (ex.: Receita ×2 · 16 pãezinhos) e o progresso (ex.: Passo 2 de 6). No topo, dois botões: "<" (Minimizar preparo) e "X" (Encerrar preparo), ver RF28.  
* **RF12 — Timer Integrado por Etapa:** Para passos com duração cadastrada, o sistema exibe um cronômetro regressivo gigante (ex.: 10:00 "restantes") com controles Play, Pause e Reiniciar. Ao término, a tela muda para o estado **"Tempo!"**, com a mensagem de orientação da etapa, aviso "Som e vibração acionados" e o botão "Reiniciar timer". O timer pertence ao preparo, não à tela: continua com o preparo minimizado, e o aviso de fim chega por notificação local quando o app está em segundo plano.  
* **RF13 — Navegação Sequencial Manual:** O avanço ocorre mediante confirmação explícita do usuário ("Concluí este passo"), permitindo também retornar ao passo anterior. Com o preparo minimizado, o ✓ do mini card também conclui o passo.  
* **RF14 — Manutenção de Tela Ativa:** Durante todo o Modo "Mão na Massa", o dispositivo impede o bloqueio automático da tela. A interface mostra o indicador "Tela sempre ligada". Com o preparo minimizado a tela volta ao comportamento normal do aparelho.  
* **RF19 — Minimizar e Encerrar o Preparo:** No Modo "Mão na Massa", o "<" do cabeçalho e o botão voltar do sistema (Android) **minimizam** o preparo e levam à Estante, sem confirmação (RF28). O "X" **encerra**: abre um modal sobre o passo atual com o título "Sair do preparo?", o texto "Você está no passo N de M. Se sair agora, o progresso e o timer em andamento serão descartados." e dois botões: **"Continuar preparando"** (ação principal, em verde, fecha o modal e mantém tudo como estava) e **"Sair do preparo"** (ação secundária, encerra o preparo e leva de volta à Bancada da receita, na mesma escala). O modal não fecha ao tocar fora dele, e o voltar do Android equivale a "Continuar preparando". Mandar o app para segundo plano não é sair do preparo.  
* **RF20 — Conclusão da Receita:** Ao confirmar "Concluí este passo" no último passo, o app mostra a tela **"Receita pronta!"**, com o mascote comemorando em um halo rosado, confete nas cores da paleta e o texto "Seu {nome da receita} saiu do forno. Bom apetite!". Um cartão de resumo mostra o **rendimento** da escala usada, os **passos concluídos** (ex.: 6 de 6) e o **tempo total**: o tempo real do preparo, contado do início (sem esse dado, o previsto da receita). Os botões são **"Voltar para a estante"** (principal) e **"Ver receita"** (secundário, leva à Bancada). Ao abrir a tela, o app dispara um háptico de sucesso e uma animação curta de entrada do mascote e do confete, que respeita a opção "reduzir movimento" do sistema.

## **2.5 Medidas, Calculadora e Preparo em Andamento (v1.5)**

* **RF25 — Medidas Caseiras na Bancada (v1.5):** Abaixo da dica "Toque na quantidade para calcular pelo que você tem", o seletor **"Original | Medidas caseiras"** troca a escrita das quantidades (de "600 g" para "5 xícaras", de "10 g" para "1 col. sopa"). A conversão vem depois da escala (×2 etc.). Ficam como estão: "un", pitada, "a gosto", unidades que já são caseiras e ingredientes em g sem densidade conhecida. A nota "Valores aproximados · 1 xícara = 240 ml" aparece só neste modo. O modo vale só enquanto a Bancada está aberta e começa em "Original". O cálculo reverso (RF07) funciona nos dois modos; "Faltam ingredientes" e o Mão na massa não mudam. As quantidades são lidas por extenso para o leitor de tela ("um terço de xícara"). Regras de unidade, arredondamento e densidade em [`medidas.md`](medidas.md). Figma: G1.  
* **RF26 — Calculadora (v1.5):** Aba própria, o conversor de medidas ("Sem medidor? A gente te ajuda!"). Um cartão mostra o ingrediente (começa em Óleo vegetal, "toque para trocar o ingrediente"), o campo de valor aceita vírgula ou ponto, e os chips de unidade (g, ml, xícara, col. sopa, col. chá) ficam num carrossel. A seção "Equivale a" tem quatro caixas: colher de sopa, colher de chá, xícara e, como quarta, "Peso" (entrada em volume) ou "Volume" (entrada em peso). A nota diz "Valores aproximados: o peso depende do ingrediente e de como ele é medido." A "Referência rápida" mostra o peso de 1 xícara (240 ml) de quatro ingredientes. Figma: G2.  
  * **Escolha do ingrediente (G9):** folha de baixo com busca ("Buscar ingrediente") e filtro por categoria, só com ingredientes de densidade conhecida.  
  * **Valor inválido (G10):** zero, negativo ou texto inválido mostram traços e "Digite um valor maior que zero."; o campo vazio tem o mesmo visual, sem a mensagem.  
  * Funciona offline, não grava nada e não lembra o último ingrediente nem a última unidade. Os resultados são lidos numa região viva quando o valor assenta.  
* **RF27 — Atalho da Calculadora no Mão na Massa (v1.5):** O botão da calculadora, entre "Passo anterior" e "Concluí este passo", abre uma gaveta "Conversor" sem sair do preparo. Ela mostra o selo do timer do passo ("mm:ss rodando" ou "pausado"; "Tempo!" quando acaba), os ingredientes da receita com densidade conhecida ("Da receita") na escala do preparo, o campo de valor, as unidades e as quatro caixas de resultado. Abrir e fechar a gaveta não mexe no passo nem no timer. Figma: G4.  
* **RF28 — Preparo em Andamento (v1.5):** O preparo pode ficar em segundo plano enquanto a pessoa usa o app. O "<" do topo **minimiza** (leva à Estante, sem confirmar) e o "X" **encerra** (com confirmação, RF19). Com o preparo minimizado, um **mini card** flutua acima da barra, na Estante, no Guia de trocas e na Calculadora, com o passo, o nome da receita, o relógio e um ✓ que conclui o passo; ao acabar o tempo, vira o aviso "Tempo! {passo}". Tocar no card, ou em "Mão na massa" da mesma receita, retoma de onde parou. Começar **outra** receita com um preparo ativo abre o modal "Já tem um preparo em andamento", com "Voltar ao preparo" e "Encerrar e começar este". O preparo só existe na memória do app: fechar o app o perde. Estados e transições em [`preparo-ativo.md`](preparo-ativo.md). Figma: G3, G5, G6 e G7 (fluxo H).  
* **RF29 — Modo de Preparo na Bancada (v1.5):** Depois dos ingredientes, a seção "Modo de preparo" mostra a contagem ("6 passos"), a dica "Dê uma olhada antes de começar. Na hora, o Mão na massa guia você passo a passo." e um cartão por passo, com número, título e instrução. Os textos não escalam com o "×2". O botão "Mão na massa" fica fixo no rodapé e some com o teclado aberto. Sem passos, a seção some e o botão fica desabilitado, com o aviso "Esta receita ainda não tem passos para preparar." Figma: C1 e G1.  
* **RF30 — Vídeo da Receita (v1.5):** Quando a receita tem "Link do vídeo de referência", a Bancada mostra, abaixo do nível e do tempo, o card "Assistir ao vídeo", com "Abre no YouTube" ou "Abre no navegador". O toque abre o link fora do app (não há player). Só abrem endereços http e https, e o formulário recusa outros esquemas. Se não abrir: "Não deu para abrir o vídeo." Figma: G8.  

# **3\. Requisitos Não Funcionais (RNF)**

* **RNF01 — Operação Offline-First:** Todas as funcionalidades principais (catálogo, cálculos, guia de substituições, ícones e timers) devem operar 100% sem conexão com a internet, utilizando armazenamento local (SQLite ou AsyncStorage). Os ícones e fontes são empacotados no app.  
* **RNF02 — Identidade Visual e Estética (Fofo / Vintage):** A interface adota estética de caderno de receitas artesanal, com a paleta e a tipografia definidas na seção 7: títulos em Caprasimo (serifada), números e instruções em Baloo 2 (sem serifa, alta legibilidade) e o nome do app em Super Water.  
* **RNF03 — Ergonomia e Acessibilidade na Cozinha:** Botões de controle no Modo "Mão na Massa" devem possuir área de toque ampla e alto contraste para leitura à distância na bancada. Textos devem usar tons derivados mais escuros (ex.: Morango Doce, Folha escura) para manter a legibilidade sobre os fundos claros.  
* **RNF04 — Compatibilidade Expo Go:** O projeto deve utilizar exclusivamente bibliotecas compatíveis com o fluxo gerenciado do Expo Go (SDK atual), sem necessidade de ejeção nativa.  
* **RNF05 — Desempenho e Feedback Tátil:** Animações de interface (como o risco nos ingredientes) devem rodar a 60fps via react-native-reanimated, acompanhadas de respostas hápticas suaves via expo-haptics.  
* **RNF06 — Consistência por Componentes:** As telas devem ser construídas a partir de componentes reutilizáveis equivalentes aos do Figma (seção 7.3), de modo que uma mudança em um componente (ex.: card de receita, modal de confirmação) se propague por todas as telas.

# **4\. Regras de Negócio (RN)**

* **RN01 — Obrigatoriedade do Rendimento Base:** Nenhuma receita pode ser salva sem a definição explícita de seu rendimento numérico e unidade correspondente, garantindo a integridade matemática dos cálculos posteriores.  
* **RN02 — Fórmula de Escalonamento:** O fator de escala (\$F\$) é definido por \$F \= \\text{Quantidade Desejada} / \\text{Quantidade Base}\$. No cálculo reverso a partir de um ingrediente \$i\$, \$F \= \\text{Disponível}\_i / \\text{Base}\_i\$, e o novo rendimento é dado por \$\\text{Rendimento Base} \\times F\$.  
* **RN03 — Execução Única:** O sistema permite executar apenas uma receita por vez no Modo "Mão na Massa", podendo esta estar multiplicada ou fracionada em múltiplos lotes. Isso vale também com o preparo minimizado: ele continua sendo o único, e começar outra receita pede para voltar a ele ou encerrá-lo (RF28).  
* **RN04 — Proteção de Receitas Nativas vs. Receitas do Usuário:** Receitas nativas do app são somente leitura em sua estrutura base (ingredientes originais, passos e rendimento base), mas suportam todas as funcionalidades de recálculo dinâmico e preparo guiado. Apenas receitas criadas pelo usuário possuem permissão de edição e exclusão.  
* **RN05 — Exclusão em Duas Etapas:** Excluir uma receita a move para a Lixeira, com confirmação em modal. Ela pode ser restaurada por 30 dias; a exclusão definitiva (manual ou automática após 30 dias) é irreversível e também exige confirmação. Remover uma receita nativa de "Minhas Receitas" não a exclui do catálogo.  
* **RN06 — Ícone Obrigatório por Categoria:** Toda receita criada pelo usuário deve ter um ícone de categoria selecionado; a categoria da receita é definida pelo ícone escolhido.

* **RN07 — Mínimo de Ingredientes e Passos:** Toda receita deve ter pelo menos 1 ingrediente e 1 passo. A remoção do último item de cada lista é bloqueada na interface (botão desabilitado com legenda explicativa).  
* **RN08 — Uso sem Conta:** O usuário pode entrar com "Continuar sem conta"; nesse caso os dados ficam apenas no aparelho e o Perfil mostra só o convite para criar uma conta, a Lixeira e os textos legais.  
* **RN09 — Preparo em Andamento (v1.5):** O preparo pode ficar em andamento enquanto o app está aberto: minimizar com o "<" mantém o passo atual, o timer e o aviso agendado. Encerrar com o "X" confirmado descarta o passo atual, os passos concluídos e qualquer timer; ao concluir a receita (RF20) o preparo também é limpo, e o próximo sempre começa no passo 1. O preparo também é encerrado quando a receita é editada, apagada ou vai para a lixeira, e ao sair da conta ou excluí-la. Nada é gravado no aparelho: fechar o app encerra o preparo (a regra "sair do preparo descarta tudo" da v1.3 está superada).

# **5\. Stack Tecnológica Recomendada (Expo Go)**

* **Framework:** React Native \+ TypeScript \+ Expo SDK  
* **Navegação:** Expo Router (navegação baseada em arquivos)  
* **Persistência Local:** expo-sqlite ou @react-native-async-storage/async-storage  
* **Recursos Nativos Expo:** expo-keep-awake (tela ativa), expo-notifications (alertas de timer), expo-audio (toque do fim do timer), expo-haptics (vibração tátil), expo-font (carregar fontes locais)  
* **Animações e UI:** react-native-reanimated, @expo-google-fonts/caprasimo e @expo-google-fonts/baloo-2, react-native-svg (ícones ilustrados e logo), lucide-react-native (ícones de interface)  
* **Foto de perfil (v1.2):** expo-image-picker volta ao MVP somente para o avatar. Não há foto de capa de receita nem de perfil de capa.  
* **Conta na nuvem (v1.4):** Firebase (Authentication e Firestore), carregado só quando configurado. Ver [`nuvem.md`](nuvem.md).  
* **Sessão e conta:** expo-secure-store para guardar a sessão. O local onde a conta e a senha são armazenadas depende da decisão registrada na seção 8.  
* **Fonte do nome do app:** a Super Water não está no Google Fonts e **não é carregada pelo app**. O nome "Miolo" só aparece no logo e no cabeçalho e vem exportado como SVG (ver [licenças](licencas.md#super-water)).

# **6\. Fluxo de Telas (Arquitetura de Navegação)**

A navegação inferior tem **quatro abas**, sem rótulos visíveis: **Estante**, **Trocas**, **Calculadora** e **Perfil**, com o botão "+" no centro. O cabeçalho exibe o nome "Miolo". No Figma, o protótipo está organizado nos fluxos A a E, G e H, listados abaixo. As rotas estão em [`rotas.md`](rotas.md).

0. **Entrada (fluxo A):** Splash animado → Login → Cadastro (ou "Continuar sem conta" direto para a Estante).  
1. **Estante de Receitas (Home):** Abas Catálogo / Minhas Receitas, busca e chips de categoria, cards com ícone. Inclui o estado vazio de "Minhas Receitas".  
2. **Guia de Trocas Rápidas (aba):** Busca, filtros e cards de substituição com ícone.  
   * **Calculadora (aba, fluxo G):** conversor de medidas (G2), com escolha de ingrediente (G9) e valor inválido (G10). RF26.  
3. **Bancada da Receita (Detalhes e Planejamento):** Seletor de rendimento, seletor "Original / Medidas caseiras" (G1), card de vídeo (G8), checklist "Separe na bancada", modo de preparo e botão "Mão na massa" fixo no rodapé. Aviso "Faltam ingredientes" (C7).  
4. **Cálculo Reverso:** Tela aberta ao tocar na quantidade de um ingrediente.  
5. **Modo Mão na Massa (Execução):** Card único por etapa, timer gigante e navegação sequencial, com o estado "Tempo!" ao fim do cronômetro, os botões "<" e "X" no topo (G3) e o atalho da calculadora, que abre a gaveta do conversor (G4, RF27).  
   * **Sair do preparo (modal, C5):** aberto pelo X do cabeçalho (RF19).  
   * **Receita pronta (C6):** tela de comemoração ao concluir o último passo (RF20).  
6. **Formulário de Receita (Criar):** "Nova receita", em três etapas (Dados, Ingredientes, Passos), com seletor de ícone/categoria.  
7. **Editar Receita:** Mesmo formulário, preenchido, com "Salvar alterações" e "Excluir receita".  
8. **Modal "Mover para a lixeira":** Confirmação sobre a lista de "Minhas Receitas".  
9. **Meu perfil (fluxo E):** Aba Perfil da barra; "Editar perfil" e "Alterar foto" abrem por cima (RF17).  
10. **Lixeira (fluxo E):** Lista com restaurar/excluir de vez, modal "Excluir de vez?" e estado vazio.  
11. **Formulário com mínimo de 1 (fluxo D):** Variante com remoção de ingrediente/passo desabilitada.  
12. **Preparo em andamento (fluxo H):** Mão na massa com os atalhos do topo (G3) e a gaveta da calculadora (G4), Estante com o preparo minimizado (G5), Guia de trocas com o aviso "Tempo!" (G6) e o modal "Já tem um preparo em andamento" (G7). RF28 e [`preparo-ativo.md`](preparo-ativo.md).

# **7\. Design System (Figma como fonte de verdade)**

## **7.1 Paleta**

| Papel | Nome | Cor |
| :---- | :---- | :---- |
| Principal | Morango | \#D96868 |
| Fundo | Farinha | \#F2F2F2 |
| Apoio verde | Salsa / Sálvia | \#91AE6E |
| Apoio verde (ação) | Manjericão | \#689D4B |
| Marrons | Miolo \#F3DFC1 (fundos de chip), Caramelo \#C98B52 (bordas e detalhes), Crosta \#8A5A3C (ícones), Chocolate \#4A2C1F (texto), Cacau \#3A2318 (tela Mão na Massa) | |
| Derivados para legibilidade | Papel \#FFFBF3, Morango claro \#F7D6CE, Sálvia clara \#E3EBD3, Morango Doce \#A94242, Folha escura \#4A6B33 | |

## **7.2 Tipografia**

* **Caprasimo:** títulos e nomes de receitas.  
* **Baloo 2:** corpo de texto, números, quantidades e instruções.  
* **Super Water:** exclusivamente o nome "Miolo" (logo e cabeçalho), na cor Morango Doce \#A94242.

## **7.3 Componentes reutilizáveis**

Abas Catálogo e Minhas Receitas, Navbar, Card catálogo, Card Receitas, Ingredientes Checklist, Barra de busca, Card de Passo, Card Ingrediente e **Modal de confirmação** (título, texto, ação destrutiva e ação de cancelar), usado em "Mover para a lixeira" e "Excluir de vez". Na v1.2 entram também o cabeçalho de card com ícone de lixeira (Card Ingrediente e Card de Passo), o sheet de foto, o logo em 3 versões e o ilustrado de mascote com utensílios nas telas de entrada. Na v1.3 entra o **mascote comemorando** (`Mascote/Comemorando`). Na v1.5 a **Navbar** passa a ter quatro abas e quatro estados (uma aba ativa por vez, com o ícone em creme e um pontinho), entra o **mini card** do preparo minimizado (selo "2/6", receita, passo, relógio, barra de segmentos e ✓; vira aviso coral "Tempo!"; o estado "Sem timer" está **pendente de desenho**), e os chips ganham o carrossel de unidades da Calculadora e o chip de escolha de ingrediente. O modal "Sair do preparo?" parte do Modal de confirmação, com o ícone trocado e a ação principal em verde em vez de destrutiva.

## **7.4 Biblioteca de ícones**

Estilo ilustrado, formas chapadas sem contorno, 3 a 4 tons da paleta, sobre azulejo pastel de cantos arredondados.

* **73 ícones de trocas** (um por ingrediente do Guia de Trocas), nomeados `Troca/...` no Figma.  
* **132 ícones de receitas** (catálogo), nomeados `Receita/...`.  
* **10 ícones de categoria** no cadastro: Pães, Tortas, Bolos, Doces, Fit, Primeiros passos, Massas, Salgados, Sopas e caldos e Outros.

## **7.5 Logo**

* **Conceito:** uma fatia de pão sorridente dando uma piscadinha, com crosta fina e miolo claro.  
* **Cor de fundo do ícone:** Morango claro \#F7D6CE.  
* **Versões:** Ícone (quadrado de cantos arredondados, para ícone do app), Horizontal (ícone \+ "Miolo" ao lado, nome centralizado na altura do ícone) e Vertical (pão e nome juntos dentro do bloco rosado).  
* **Tamanho mínimo:** o pão continua reconhecível em 32 px, mas a piscadinha só aparece de verdade a partir de cerca de 48 px.  
* **Mascote comemorando (v1.3):** mesma fatia, sem braços, com olhos em arco (felizes), boca aberta com língua rosada, bochechas e um chapéu de festa no estilo dos ícones (cone em Morango com listras em Morango claro, faixa em Morango Doce e pompom amarelo). Usado na tela "Receita pronta!". Não substitui o logo e não vai no ícone do app.

# **8\. Pendências e Pontos de Atenção**

* **Decisão registrada, fonte Super Water:** não é embarcada no app; o nome "Miolo" vem do SVG. Continua em aberto confirmar a licença para o desenho do nome, porque as fontes consultadas divergem (ver [licenças](licencas.md#super-water)).  
* **Decisão registrada, ícone da receita:** cada receita guarda o ícone num campo `icone` do banco local; receitas do usuário usam o ícone da categoria.  
* **Decisão registrada, conta de usuário (v1.4):** conta na nuvem com Firebase, em etapas (issue #31): base, login, sincronização e fechamento. O SQLite continua sendo a base local, e o app segue funcionando offline e sem conta. O login na nuvem (RF21), a sincronização (RF22) e a exclusão dos dados (RF23) estão feitos; a conta local, sem recuperação de senha, vale quando o serviço não está configurado. Ver [`nuvem.md`](nuvem.md).  
* Foto de capa enviada pelo usuário não entra na v1.2 e segue como candidata a uma versão futura.  
* **Decisão superada, sair do preparo (v1.3):** "sair descarta o progresso" deixou de valer na v1.5. **Nova decisão (v1.5):** o preparo pode ficar em andamento, minimizado, enquanto o app está aberto (RN09, RF28). Continua em aberto guardar o preparo no aparelho para sobreviver ao app fechado (hoje ele se perde); se isso incomodar na cozinha, guardar só no aparelho, sem nuvem.  
* **Tempo total na tela "Receita pronta!":** mostra o tempo real do preparo, contado do início (inclui o tempo minimizado); sem esse dado, o previsto da receita.  
* **Ligação do prompt/protótipo:** no Figma, a tela C6 não tem link vindo do C3 (que mostra o passo 2 de 6); ela é alcançada ao concluir o último passo. A implementação deve fazer essa ligação.  
* Revisar com quem entende de direito digital os Termos de uso e a Política de privacidade (RF24) antes de publicar nas lojas.  
* Acessibilidade: confirmar contraste do texto creme sobre o fundo Morango no splash e oferecer a versão sem animação (RF15).  
* Criar variante "desabilitado" nos componentes Card Ingrediente e Card de Passo.  
* **Densidades numa balança (#45):** os valores da tabela de [`medidas.md`](medidas.md) vêm do protótipo e de uma tabela estrangeira e não foram pesados. Conferir numa balança e decidir a fonte definitiva e a licença.  
* **Textos dos passos 1 e 3 a 6 do exemplo (#49):** no protótipo só o texto do passo 2 do "Pão de leite macio" veio do app; os outros cinco foram escritos à mão. Rever.  
* **"Sem timer" no mini card (#52, #56):** o app mostra "Sem timer", mas o estado ainda não foi desenhado no protótipo.  
* **Rodar o protótipo (#56):** os fluxos G e H foram conferidos pelos nomes e posições, mas ainda não rodaram como protótipo.
