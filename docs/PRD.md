# **Documento de Requisitos de Software (PRD / SRS)**

**Projeto:** Miolo \- Caderno de Receitas e Modo Mão na Massa (App de Panificação e Culinária Caseira)  
**Plataforma:** Mobile (Android / iOS via React Native & Expo Go)  
**Versão:** 1.5 (MVP, alinhada ao protótipo do Figma com os fluxos G e H; o que ainda não está no app vem marcado como **planejado**)

## **Registro de alterações (v1.4 → v1.5)**

Tudo o que é novo nesta versão está **planejado**: vem do protótipo do Figma (fluxos G e H) e das issues #44 a #56, e ainda não existe no app. Onde uma dúvida das issues continua aberta, o texto diz "a definir (#NN)" e a dúvida está em "Decisões pendentes" (seção 8).

| Tema | Mudança |
| :---- | :---- |
| Medidas caseiras | Na Bancada, seletor "Original \| Medidas caseiras" com a nota "Valores aproximados · 1 xícara = 240 ml" (RF25). Regras em [`medidas.md`](medidas.md). |
| Calculadora | Nova aba **Calculadora**, com o conversor de medidas e a "Referência rápida" (RF26). |
| Atalho no preparo | Botão da calculadora no Mão na massa, que abre uma gaveta com o conversor e o timer rodando (RF27). |
| Preparo em andamento | "<" minimiza e "X" encerra; mini card nas abas, aviso "Tempo!" e modal "Já tem um preparo em andamento" (RF28). Estados em [`preparo-ativo.md`](preparo-ativo.md). |
| Modo de preparo na Bancada | Passos listados depois dos ingredientes; o botão "Mão na massa" desce para o fim da página (RF29). |
| Receita com vídeo | Card "Assistir ao vídeo" na Bancada, só quando a receita tem vídeo (RF30). |
| Navbar | Quatro abas (Estante, Trocas, Calculadora, Perfil) e o "+" no centro, sem rótulos visíveis (RF01, RF10, RF17). |
| Perfil | Abre pela navbar, não mais pelo avatar do cabeçalho. O formulário "Sobre você / Seu jeito de cozinhar" já saiu do app e o texto foi corrigido (RF17). |
| Sair do preparo | Deixa de descartar tudo: "<" minimiza e "X" encerra, com a confirmação de hoje (RF11 a RF14, RF19, RN09). |
| Fluxo de telas e design | Fluxos G (G1 a G8) e H na seção 6; navbar de quatro estados, mini card, chips e degradê dos carrosséis na seção 7.3. |
| Acessibilidade | Requisitos das novas funcionalidades (RNF07 e seção 7.6). |
| Decisões pendentes | Lista das dúvidas em aberto das issues #45 a #54 (seção 8). |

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
| Foto de capa | Removida do MVP. No lugar dela, cada receita tem um **ícone ilustrado**: o usuário escolhe 1 de 5 ícones de categoria (Pães, Tortas, Bolos, Doces, Outros) e as receitas nativas usam ícones específicos (biblioteca de 32). |
| Guia de Trocas | Cada ingrediente do guia tem um ícone próprio (biblioteca de 48). Filtros por categoria e busca. |
| Edição e exclusão | Nova tela "Editar receita" e novo componente de **modal de confirmação** para excluir. |
| Minhas Receitas | Abas Catálogo / Minhas Receitas com contador, selos "Do catálogo" e "Criada por você", aviso de proteção e estado vazio. |
| Cálculo reverso | Detalhado como fluxo próprio (tenho na despensa → fator de escala → novo rendimento → resto da receita). |
| Fim do timer | Estado "Tempo!" especificado (som, vibração, reiniciar). |
| Identidade visual | Paleta, tipografia (Caprasimo, Baloo 2, Super Water) e **logo** formalizados (seção 7). |
| Stack | `expo-image-picker` sai do MVP; entram `expo-font` e `react-native-svg`. |

# **1\. Visão Geral do Produto**

## **1.1 Objetivo**

Desenvolver um aplicativo mobile offline-first voltado para panificação e culinária caseira (pães, tortas, bolos e doces), que transforme receitas extraídas de vídeos ou anotações dispersas em fichas técnicas confiáveis, com cálculo dinâmico de proporções e um modo de execução passo a passo inspirado em aplicativos de treino (timers guiados de foco único).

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
* **Planejado (v1.5):** medidas caseiras, Calculadora (aba e gaveta no preparo), preparo em andamento (minimizar e retomar), modo de preparo na Bancada e vídeo da receita (RF25 a RF30). Continua fora do escopo o player de vídeo dentro do app.

# **2\. Requisitos Funcionais (RF)**

## **2.1 Catálogo e Gerenciamento de Receitas**

* **RF01 — Listar Receitas (Estante):** O sistema deve exibir na tela inicial duas abas, "Catálogo" (receitas nativas) e "Minhas Receitas" (receitas cadastradas pelo usuário e receitas nativas salvas por ele), esta última com contador de itens. As receitas devem ser apresentadas em cards contendo **ícone ilustrado**, título, categoria, nível da receita (Fácil, Médio ou Difícil) e rendimento base. Em "Minhas Receitas", cada card traz um selo de origem: "Do catálogo" ou "Criada por você". A tela exibe ainda o título "Receitas para assar hoje" e o aviso: "Receitas do catálogo não mudam! Você pode tirá-las daqui, mas só as suas podem ser editadas ou excluídas."  
  * **Planejado (v1.5):** a navegação inferior passa a ter quatro abas (Estante, Trocas, Calculadora e Perfil) em volta do "+", sem rótulos visíveis (seção 7.3). O cabeçalho da Estante deixa de mostrar o avatar. Hoje o app tem duas abas, Estante e Trocas.  
* **RF01.1 — Estado vazio:** Quando "Minhas Receitas" não tiver itens, exibir a mensagem "Seu caderno está vazio" com texto de apoio e dois botões: "Explorar o catálogo" e "Criar minha receita".  
* **RF01.2 — Ícones das receitas:** Receitas nativas usam um ícone específico do tema da receita (biblioteca de 32 ícones, ex.: pão de leite, bolo de cenoura, torta de limão, brigadeiro). Receitas criadas pelo usuário usam o ícone da categoria escolhida no cadastro (RF03).  
* **RF02 — Filtrar e Buscar Receitas:** O usuário deve poder filtrar receitas por categoria (Todas, Pães, Tortas, Bolos, Doces, Outros) por meio de chips e buscar pelo nome da receita ("Buscar receitas" no catálogo e "Buscar nas minhas receitas" na outra aba).  
* **RF03 — Cadastrar Nova Receita:** O sistema deve fornecer um formulário estruturado, dividido em três etapas (1 · Dados, 2 · Ingredientes, 3 · Passos), contendo:  
  * Dados gerais: Título (obrigatório), **Ícone e categoria (obrigatório)** e Link do vídeo de referência (opcional). O ícone é escolhido entre 5 opções padrão, correspondentes às categorias Pães, Tortas, Bolos, Doces e Outros. Não há envio de foto no MVP.  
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
* **RF17 — Meu perfil:** Hoje é aberto pelo avatar no cabeçalho da Estante. **Planejado (v1.5):** abre pela aba Perfil da navbar (RF01), sem o avatar no cabeçalho e sem o botão "Voltar"; Editar perfil e Alterar senha abrem por cima. Se a navbar também aparece nessas telas e na Lixeira, nos Termos e na Privacidade, é a definir (#46).  
  * **Com conta:** avatar, nome e e-mail, aviso de e-mail não confirmado (RF21), dois contadores ("Criadas por você" e "Salvas do catálogo"), o estado da sincronização (RF22) e as ações "Editar perfil" (nome e foto), "Alterar senha", "Lixeira", "Sair da conta" e "Excluir conta", além dos links para Termos de uso e Política de privacidade (RF24).  
  * **Sem conta (RN08):** "Você está sem conta", com o convite "Entrar ou criar conta", a Lixeira e os textos legais.  
  * **Editar foto:** sheet com "Tirar foto", "Escolher da galeria", "Remover foto" (só quando há foto) e "Cancelar".  
  * O formulário "Sobre você / Seu jeito de cozinhar" (texto curto, tipos de receita, nível de experiência e restrições) **saiu do app** e não é requisito. Também saiu "Escolher um ícone" do sheet de foto.  
  * **Foto de capa de perfil não será adaptada.**  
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

* **RF09 — Checklist Interativo de Ingredientes:** Sob o título "Separe na bancada" e com contador de progresso (ex.: 2 de 7), o usuário marca cada ingrediente conforme o separa, acionando uma animação de risco à mão e feedback tátil leve. O botão "Mão na massa" inicia o preparo.  
* **RF10 — Guia de Substituições Culinárias:** O aplicativo disponibiliza uma aba dedicada ("Trocas", na barra de navegação; **planejado (v1.5):** uma das quatro abas, sem rótulo visível, com o nome mantido para leitor de tela) com o título "Faltou ingrediente? Dá para trocar.", busca ("Buscar por ingredientes") e filtros por categoria (Todas, Ovos, Gorduras, Laticínios, Fermentos). Cada item é um card com **ícone do ingrediente**, a referência ("para cada 1 unidade", "para cada 100 g"), a troca sugerida com proporção e uma dica de uso (ex.: "Bolos e pães macios. Não serve para folhados."). A base local deve cobrir cerca de 48 ingredientes, cada um com seu ícone.

## **2.4 Modo "Mão na Massa" (Execução Guiada)**

* **RF11 — Exibição em Foco Único:** Ao iniciar o preparo, o aplicativo apresenta um passo por vez em tela escura de alto contraste e tipografia ampliada, exibindo o nome da receita, a escala em uso (ex.: Receita ×2 · 16 pãezinhos) e o progresso (ex.: Passo 2 de 6). **Planejado (v1.5):** o cabeçalho traz "<" (minimizar) e "X" (encerrar), ver RF28.  
* **RF12 — Timer Integrado por Etapa:** Para passos com duração cadastrada, o sistema exibe um cronômetro regressivo gigante (ex.: 10:00 "restantes") com controles Play, Pause e Reiniciar. Ao término, a tela muda para o estado **"Tempo!"**, com a mensagem de orientação da etapa, aviso "Som e vibração acionados" e o botão "Reiniciar timer". **Planejado (v1.5):** com o preparo minimizado o timer continua, e o fim do passo avisa por notificação, som e vibração, além do mini card (RF28; ver [`timer.md`](timer.md)).  
* **RF13 — Navegação Sequencial Manual:** O avanço ocorre mediante confirmação explícita do usuário ("Concluí este passo"), permitindo também retornar ao passo anterior. **Planejado (v1.5):** a barra de baixo ganha o botão da calculadora, entre "voltar passo" e "Concluí este passo" (RF27).  
* **RF14 — Manutenção de Tela Ativa:** Durante todo o Modo "Mão na Massa", o dispositivo impede o bloqueio automático da tela. A interface mostra o indicador "Tela sempre ligada". Com o preparo minimizado (RF28), manter a tela ligada é a definir (#51).  
* **RF19 — Minimizar e Encerrar o Preparo:** Hoje (v1.3), tocar no X ou no voltar do Android abre o modal "Sair do preparo?" e sair descarta tudo. **Planejado (v1.5):** o cabeçalho do Mão na massa tem dois botões.  
  * **"<" minimiza:** o preparo continua vivo e a pessoa volta para a tela de onde veio (RF28).  
  * **"X" encerra:** abre o modal sobre o passo atual, com o título "Sair do preparo?", o texto "Você está no passo N de M. Se sair agora, o progresso e o timer em andamento serão descartados." e dois botões: **"Continuar preparando"** (principal, em verde, fecha o modal e mantém tudo) e **"Sair do preparo"** (secundário, encerra o preparo e volta à Bancada da receita). O modal não fecha ao tocar fora dele.  
  * O botão voltar do Android minimiza ou abre a confirmação: a definir (#51).  
  * Mandar o app para segundo plano não é sair do preparo.  
* **RF20 — Conclusão da Receita:** Ao confirmar "Concluí este passo" no último passo, o app mostra a tela **"Receita pronta!"**, com o mascote comemorando em um halo rosado, confete nas cores da paleta e o texto "Seu {nome da receita} saiu do forno. Bom apetite!". Um cartão de resumo mostra o **rendimento** da escala usada, os **passos concluídos** (ex.: 6 de 6) e o **tempo total** previsto da receita (o tempo cadastrado, não o cronometrado). Os botões são **"Voltar para a estante"** (principal) e **"Ver receita"** (secundário, leva à Bancada). Ao abrir a tela, o app dispara um háptico de sucesso e uma animação curta de entrada do mascote e do confete, que respeita a opção "reduzir movimento" do sistema.

## **2.5 Medidas, Calculadora e Preparo em Andamento (v1.5, planejado)**

Tudo nesta seção vem do protótipo (fluxos G e H) e ainda não existe no app. Onde a dúvida continua aberta, o texto diz "a definir (#NN)"; a lista está em "Decisões pendentes" (seção 8).

* **RF25 — Medidas Caseiras na Bancada:** Na tela da receita (G1), um seletor "Original | Medidas caseiras" troca as quantidades dos ingredientes (ex.: 120 g → ⅓ xícara). O item ativo é destacado em coral.  
  * A conversão vale para o valor já escalonado (×2 etc.) e segue as regras de [`medidas.md`](medidas.md).  
  * Ingredientes contáveis ("2 un") ficam como estão (RF08) e os sem densidade conhecida ficam na quantidade original.  
  * No modo caseiro, aparece a nota de rodapé "Valores aproximados · 1 xícara = 240 ml".  
  * O toque na quantidade (cálculo reverso, RF07) continua nos dois modos. Se o modo é lembrado (por receita, global ou só com a tela aberta), qual unidade o cálculo reverso pede e se "Faltam ingredientes" e o checklist seguem o modo: a definir (#48).  
* **RF26 — Calculadora (aba):** Aba própria (G2), "Conversor de medidas · Sem medidor? Eu converto.". Tem o card do ingrediente ("toque para trocar o ingrediente"), o campo de valor, os chips de unidade (g, ml, xícara, col. sopa, col. chá) em carrossel e "Equivale a", com quatro caixas: colher de sopa, colher de chá, xícara e, conforme a entrada, peso (entrada em volume) ou volume (entrada em peso).  
  * Nota "Valores aproximados: o peso depende do ingrediente e de como ele é medido."  
  * "Referência rápida: 1 xícara (240 ml) equivale a", com farinha de trigo, açúcar refinado, manteiga e leite.  
  * Funciona offline e não grava nada. O campo valida vazio, zero, negativo e vírgula decimal (pt-BR).  
  * Lista de ingredientes da escolha, ingrediente e valor iniciais e se a última escolha é lembrada: a definir (#47).  
* **RF27 — Atalho da Calculadora no Mão na Massa:** Um botão na barra de baixo (G3), entre "voltar passo" e "Concluí este passo", abre uma gaveta (G4) com o mesmo conversor, o selo "mm:ss rodando" com o tempo do passo e os ingredientes da receita ("Da receita"). O timer do passo continua rodando com a gaveta aberta. A gaveta fecha pelo voltar do Android, pelo gesto e pelo toque fora, e o foco volta ao botão. O que aparece se o tempo acabar com a gaveta aberta e se o selo é anunciado a cada segundo: a definir (#54).  
* **RF28 — Preparo em Andamento:** O preparo ativo vive fora da tela e continua enquanto a pessoa navega (estados e transições em [`preparo-ativo.md`](preparo-ativo.md)).  
  * **Minimizar e encerrar:** "<" minimiza e "X" encerra (RF19). Retomar leva ao mesmo passo, com o timer certo. Só um preparo por vez (RN03).  
  * **Mini card:** com o preparo minimizado, um card flutua acima da navbar na Estante (G5) e no Guia de trocas (G6), com o selo de passo ("2/6"), o nome da receita, "Passo 2 · Sove a massa", o timer, o botão de voltar ao preparo e uma barra com um segmento por passo. Se aparece também na Calculadora e no Perfil, o que mostra num passo sem timer e o que o toque faz em "Tempo!": a definir (#52).  
  * **Aviso "Tempo!":** quando o tempo do passo acaba, o card vira um aviso coral, "Tempo! Sove a massa", com "Toque para voltar ao preparo". O fim do passo continua avisando por notificação local, som e vibração (RF12).  
  * **Outra receita:** ao tentar começar outra receita com um preparo ativo (G7), o modal "Já tem um preparo em andamento" diz "{Receita} está no passo N de M. Volte a ele ou encerre para começar o {Nova}.", com "Voltar ao preparo" (principal) e "Encerrar e começar este" (secundário). Se aparece ao abrir a Bancada ou só ao tocar em "Mão na massa", e o que acontece com a mesma receita em outra escala: a definir (#53).  
  * Se o app for fechado e reaberto, e se a receita for editada ou for para a lixeira durante o preparo: a definir (#51).  
* **RF29 — Modo de Preparo na Bancada:** Depois dos ingredientes, a seção "Modo de preparo" mostra a contagem ("6 passos") e o texto "Dê uma olhada antes de começar. Na hora, o Mão na massa guia você passo a passo.". Cada passo tem o número em um círculo rosa, o título e a descrição. O botão "Mão na massa" desce para o fim da página. Sem passos, a seção some e fica o aviso atual do botão. Os textos dos passos não escalam com o "×2" (a confirmar, #49).  
* **RF30 — Receita com Vídeo:** Se a receita tem "Link do vídeo de referência" (RF03), a Bancada mostra, abaixo da dificuldade e do tempo, o card "Assistir ao vídeo · Abre no YouTube" (G8). O toque abre o link fora do app (só `http` e `https`, RN11); se falhar, aparece "Não deu para abrir o vídeo.". Sem vídeo, a tela não muda. Para link que não é do YouTube e para receitas do catálogo com vídeo: a definir (#50).

# **3\. Requisitos Não Funcionais (RNF)**

* **RNF01 — Operação Offline-First:** Todas as funcionalidades principais (catálogo, cálculos, guia de substituições, ícones e timers) devem operar 100% sem conexão com a internet, utilizando armazenamento local (SQLite ou AsyncStorage). Os ícones e fontes são empacotados no app.  
* **RNF02 — Identidade Visual e Estética (Fofo / Vintage):** A interface adota estética de caderno de receitas artesanal, com a paleta e a tipografia definidas na seção 7: títulos em Caprasimo (serifada), números e instruções em Baloo 2 (sem serifa, alta legibilidade) e o nome do app em Super Water.  
* **RNF03 — Ergonomia e Acessibilidade na Cozinha:** Botões de controle no Modo "Mão na Massa" devem possuir área de toque ampla e alto contraste para leitura à distância na bancada. Textos devem usar tons derivados mais escuros (ex.: Morango Doce, Folha escura) para manter a legibilidade sobre os fundos claros.  
* **RNF04 — Compatibilidade Expo Go:** O projeto deve utilizar exclusivamente bibliotecas compatíveis com o fluxo gerenciado do Expo Go (SDK atual), sem necessidade de ejeção nativa.  
* **RNF05 — Desempenho e Feedback Tátil:** Animações de interface (como o risco nos ingredientes) devem rodar a 60fps via react-native-reanimated, acompanhadas de respostas hápticas suaves via expo-haptics.  
* **RNF06 — Consistência por Componentes:** As telas devem ser construídas a partir de componentes reutilizáveis equivalentes aos do Figma (seção 7.3), de modo que uma mudança em um componente (ex.: card de receita, modal de confirmação) se propague por todas as telas.

* **RNF07 — Acessibilidade das novidades (v1.5, planejado):** Ver também a seção 7.6.  
  * Quantidades convertidas são lidas por extenso para leitor de tela ("um terço de xícara").  
  * Abas, chips e o seletor "Original | Medidas caseiras" informam o estado "selecionado", e o selecionado não depende só de cor, check ou ponto.  
  * Todo alvo de toque tem pelo menos 44 px.  
  * O "Tempo!" do mini card é anunciado, e o mini card é um botão com nome completo.  
  * Animações do mini card, do degradê e da gaveta respeitam "reduzir movimento".  

# **4\. Regras de Negócio (RN)**

* **RN01 — Obrigatoriedade do Rendimento Base:** Nenhuma receita pode ser salva sem a definição explícita de seu rendimento numérico e unidade correspondente, garantindo a integridade matemática dos cálculos posteriores.  
* **RN02 — Fórmula de Escalonamento:** O fator de escala (\$F\$) é definido por \$F \= \\text{Quantidade Desejada} / \\text{Quantidade Base}\$. No cálculo reverso a partir de um ingrediente \$i\$, \$F \= \\text{Disponível}\_i / \\text{Base}\_i\$, e o novo rendimento é dado por \$\\text{Rendimento Base} \\times F\$.  
* **RN03 — Execução Única:** O sistema permite executar apenas uma receita por vez no Modo "Mão na Massa", podendo esta estar multiplicada ou fracionada em múltiplos lotes.  
* **RN04 — Proteção de Receitas Nativas vs. Receitas do Usuário:** Receitas nativas do app são somente leitura em sua estrutura base (ingredientes originais, passos e rendimento base), mas suportam todas as funcionalidades de recálculo dinâmico e preparo guiado. Apenas receitas criadas pelo usuário possuem permissão de edição e exclusão.  
* **RN05 — Exclusão em Duas Etapas:** Excluir uma receita a move para a Lixeira, com confirmação em modal. Ela pode ser restaurada por 30 dias; a exclusão definitiva (manual ou automática após 30 dias) é irreversível e também exige confirmação. Remover uma receita nativa de "Minhas Receitas" não a exclui do catálogo.  
* **RN06 — Ícone Obrigatório por Categoria:** Toda receita criada pelo usuário deve ter um ícone de categoria selecionado; a categoria da receita é definida pelo ícone escolhido.

* **RN07 — Mínimo de Ingredientes e Passos:** Toda receita deve ter pelo menos 1 ingrediente e 1 passo. A remoção do último item de cada lista é bloqueada na interface (botão desabilitado com legenda explicativa).  
* **RN08 — Uso sem Conta:** O usuário pode entrar com "Continuar sem conta"; nesse caso os dados ficam apenas no aparelho e o perfil não fica disponível até a criação de uma conta.  
* **RN09 — Minimizar Guarda, Encerrar Descarta (v1.5, planejado):** Minimizar o preparo (RF19) o guarda em memória, com receita, escala, passo atual, passos concluídos e timer, até que seja encerrado ou concluído. Confirmar o "X", concluir o último passo (RF20), sair da conta ou excluí-la limpam o preparo, de modo que o próximo sempre começa no passo 1 (reforça a RN03). Se o preparo sobrevive ao fechamento do app: a definir (#51). Até a v1.5 chegar ao app, vale o comportamento da v1.3: sair do preparo descarta tudo.  
* **RN10 — Conversões Aproximadas:** Medidas caseiras e o conversor são aproximações (marcadas com "≈") e nunca são gravadas na receita: o banco guarda sempre a quantidade original. Ingredientes contáveis e sem densidade ficam fora da conversão.  
* **RN11 — Links só http e https:** O "Assistir ao vídeo" só abre endereços `http` e `https`. Se o formulário já recusa outros esquemas, ou se isso precisa ser validado também no cadastro, é uma conferência da #50.  

# **5\. Stack Tecnológica Recomendada (Expo Go)**

* **Framework:** React Native \+ TypeScript \+ Expo SDK  
* **Navegação:** Expo Router (navegação baseada em arquivos)  
* **Persistência Local:** expo-sqlite ou @react-native-async-storage/async-storage  
* **Recursos Nativos Expo:** expo-keep-awake (tela ativa), expo-notifications (alertas de timer), expo-haptics (vibração tátil), expo-font (carregar fontes locais)  
* **Animações e UI:** react-native-reanimated, @expo-google-fonts/caprasimo e @expo-google-fonts/baloo-2, react-native-svg (ícones ilustrados e logo), lucide-react-native (ícones de interface)  
* **Foto de perfil (v1.2):** expo-image-picker volta ao MVP somente para o avatar. Não há foto de capa de receita nem de perfil de capa.  
* **Sessão e conta:** expo-secure-store para guardar a sessão. O local onde a conta e a senha são armazenadas depende da decisão registrada na seção 8.  
* **Fonte do nome do app:** a Super Water não está no Google Fonts e **não é carregada pelo app**. O nome "Miolo" só aparece no logo e no cabeçalho e vem exportado como SVG (ver [licenças](licencas.md#super-water)).

# **6\. Fluxo de Telas (Arquitetura de Navegação)**

Hoje a navegação inferior tem duas abas, **Estante** e **Trocas**, e o cabeçalho exibe o nome "Miolo" e o avatar. **Planejado (v1.5):** a barra passa a ter quatro abas, **Estante**, **Trocas**, **Calculadora** e **Perfil**, com o "+" no centro e sem avatar no cabeçalho. No Figma, o protótipo está organizado em sete fluxos (A a E, G e H), listados abaixo.

0. **Entrada (fluxo A):** Splash animado → Login → Cadastro (ou "Continuar sem conta" direto para a Estante).  
1. **Estante de Receitas (Home):** Abas Catálogo / Minhas Receitas, busca e chips de categoria, cards com ícone. Inclui o estado vazio de "Minhas Receitas".  
2. **Guia de Trocas Rápidas (Aba Secundária):** Busca, filtros e cards de substituição com ícone.  
3. **Bancada da Receita (Detalhes e Planejamento):** Seletor de rendimento, checklist "Separe na bancada" e botão "Mão na massa".  
4. **Cálculo Reverso:** Tela aberta ao tocar na quantidade de um ingrediente.  
5. **Modo Mão na Massa (Execução):** Card único por etapa, timer gigante e navegação sequencial, com o estado "Tempo!" ao fim do cronômetro.  
   * **Sair do preparo (modal, C5):** aberto pelo X do cabeçalho ou pelo voltar do Android (RF19).  
   * **Receita pronta (C6):** tela de comemoração ao concluir o último passo (RF20).  
6. **Formulário de Receita (Criar):** "Nova receita", em três etapas (Dados, Ingredientes, Passos), com seletor de ícone/categoria.  
7. **Editar Receita:** Mesmo formulário, preenchido, com "Salvar alterações" e "Excluir receita".  
8. **Modal "Mover para a lixeira":** Confirmação sobre a lista de "Minhas Receitas".  
9. **Meu perfil e Editar foto (fluxo E):** Aberto pelo avatar (planejado: pela aba Perfil); "Editar foto" é um sheet sobre o perfil.  
10. **Lixeira (fluxo E):** Lista com restaurar/excluir de vez, modal "Excluir de vez?" e estado vazio.  
11. **Formulário com mínimo de 1 (fluxo D):** Variante com remoção de ingrediente/passo desabilitada.
12. **Fluxo G, "Medidas caseiras e conversor" (planejado):**
    * **G1 Bancada, medidas caseiras:** seletor "Original | Medidas caseiras" (RF25).
    * **G2 Calculadora (aba própria):** o conversor (RF26).
    * **G8 Bancada, com vídeo anexado:** card "Assistir ao vídeo" (RF30).
13. **Fluxo H, "Preparo em andamento" (planejado):**
    * **G3 Mão na massa, atalhos no topo:** "<" e "X" no cabeçalho e o botão da calculadora (RF19, RF27). O nome do Figma fala em "topo", mas o botão da calculadora fica na barra de baixo (#54).
    * **G4 Mão na massa, gaveta da calculadora:** o conversor com o timer rodando (RF27).
    * **G5 Estante, preparo minimizado:** mini card (RF28).
    * **G6 Guia de trocas, Tempo!:** o mini card em aviso coral (RF28).
    * **G7 Já tem um preparo em andamento (modal):** RF28.

O Modo de preparo na Bancada (RF29) aparece em C1 e G1. As telas G1 a G8 pertencem aos fluxos G e H como acima. As pendências do próprio protótipo estão na #56.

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

Abas Catálogo e Minhas Receitas, Navbar, Card catálogo, Card Receitas, Ingredientes Checklist, Barra de busca, Card de Passo, Card Ingrediente e **Modal de confirmação** (título, texto, ação destrutiva e ação de cancelar), usado em "Mover para a lixeira" e "Excluir de vez". Na v1.2 entram também o cabeçalho de card com ícone de lixeira (Card Ingrediente e Card de Passo), o sheet de foto, o logo em 3 versões e o ilustrado de mascote com utensílios nas telas de entrada. Na v1.3 entra o **mascote comemorando** (`Mascote/Comemorando`). O modal "Sair do preparo?" parte do Modal de confirmação, com o ícone trocado e a ação principal em verde em vez de destrutiva.

**Novidades da v1.5 (planejado):**

* **Navbar de quatro estados:** quatro abas (Estante, Trocas, Calculadora, Perfil) em volta do "+", sem rótulos, com ícones de 26 px afastados dos cantos. A aba ativa tem o ícone em creme e um pontinho abaixo.  
* **Mini card do preparo:** card flutuante acima da navbar, com 16 px de padding, selo de passo, nome da receita em uma linha (cortado se longo), "Passo N · título", timer, botão de voltar e barra de segmentos. Em "Tempo!" vira um aviso coral.  
* **Chips:** 44 px de altura, 14 px de padding lateral, 6 px entre chips e texto em 15 ExtraBold. O chip selecionado ganha um check.  
* **Degradê (fade) nos carrosséis:** os filtros de categoria e os chips de unidade rolam na horizontal, cortados na margem do conteúdo, com um degradê no fim. O blur foi testado e descartado. Vale para a Estante, o Guia de trocas e a gaveta do conversor.  
* **Conversor:** cards com 20 px de padding, 14 px entre cards e caixas de resultado mais altas, reaproveitado na Calculadora e na gaveta.  
* **Folhas de baixo** (foto de perfil, cálculo reverso e gaveta): margem lateral de 39 px de cada lado; se é da folha ou do conteúdo, conferir no Figma (E2, C2 e G4, #55).

## **7.4 Biblioteca de ícones**

Estilo ilustrado, formas chapadas sem contorno, 3 a 4 tons da paleta, sobre azulejo pastel de cantos arredondados.

* **48 ícones de trocas** (um por ingrediente do Guia de Trocas), nomeados `Troca/...` no Figma.  
* **32 ícones de receitas** (catálogo), nomeados `Receita/...`.  
* **5 ícones de categoria** no cadastro: Pães, Tortas, Bolos, Doces e Outros.

## **7.5 Logo**

* **Conceito:** uma fatia de pão sorridente dando uma piscadinha, com crosta fina e miolo claro.  
* **Cor de fundo do ícone:** Morango claro \#F7D6CE.  
* **Versões:** Ícone (quadrado de cantos arredondados, para ícone do app), Horizontal (ícone \+ "Miolo" ao lado, nome centralizado na altura do ícone) e Vertical (pão e nome juntos dentro do bloco rosado).  
* **Tamanho mínimo:** o pão continua reconhecível em 32 px, mas a piscadinha só aparece de verdade a partir de cerca de 48 px.  
* **Mascote comemorando (v1.3):** mesma fatia, sem braços, com olhos em arco (felizes), boca aberta com língua rosada, bochechas e um chapéu de festa no estilo dos ícones (cone em Morango com listras em Morango claro, faixa em Morango Doce e pompom amarelo). Usado na tela "Receita pronta!". Não substitui o logo e não vai no ícone do app.

## **7.6 Acessibilidade das novidades (v1.5, planejado)**

| Funcionalidade | Requisito |
| :---- | :---- |
| Navbar | Cada aba mantém o nome para o leitor de tela, com papel de aba e estado "selecionada". O ativo não depende só da cor (há o pontinho). Alvo de toque de 44 px. |
| Chips e filtros | Estado "selecionado" nos chips; o check não é o único sinal. Alvo de 44 px. |
| Medidas caseiras | O seletor informa o modo ativo. As quantidades são lidas por extenso ("um terço de xícara"), por uma função própria de texto falado. |
| Calculadora e gaveta | Os resultados são lidos quando mudam (região viva), os chips informam o selecionado e os campos têm rótulo. O selo "rodando" não é anunciado a cada segundo (a confirmar, #54). Foco volta ao botão da calculadora ao fechar a gaveta. |
| Mini card | É um botão com nome completo ("Preparo em andamento, Pão de leite macio, passo 2 de 6, 9 minutos e 42 segundos"). O aviso "Tempo!" é anunciado. Respeita "reduzir movimento". Contraste do texto sobre o coral a conferir. |
| Modal "Já tem um preparo em andamento" | Como os outros modais: foco, botão voltar do Android e leitor de tela. |
| Modo de preparo na Bancada | O título da seção é um cabeçalho e os passos formam uma lista numerada. |
| Vídeo | Papel de link e dica de que abre fora do app. |

# **8\. Pendências e Pontos de Atenção**

* **Decisão registrada, fonte Super Water:** não é embarcada no app; o nome "Miolo" vem do SVG. Continua em aberto confirmar a licença para o desenho do nome, porque as fontes consultadas divergem (ver [licenças](licencas.md#super-water)).  
* Definir se os ícones de receitas nativas serão ligados à receita por um campo `icone` no banco local (recomendado) ou por categoria.  
* **Decisão registrada, conta de usuário (v1.4):** conta na nuvem com Firebase, em etapas (issue #31): base, login, sincronização e fechamento. O SQLite continua sendo a base local, e o app segue funcionando offline e sem conta. O login na nuvem (RF21), a sincronização (RF22) e a exclusão dos dados (RF23) estão feitos; a conta local, sem recuperação de senha, vale quando o serviço não está configurado. Ver [`nuvem.md`](nuvem.md).  
* Foto de capa enviada pelo usuário não entra na v1.2 e segue como candidata a uma versão futura.  
* **Decisão registrada, sair do preparo (v1.3 → v1.5):** na v1.3 sair descartava o progresso. A v1.5 muda isso: "<" minimiza e "X" encerra (RF19, RN09), o que atende à frustração prevista (por exemplo, após o timer de uma massa que já está descansando). Guardar o preparo no banco local, para sobreviver ao fechamento do app, segue em aberto (#51).  
* **Tempo total na tela "Receita pronta!":** mostra o tempo previsto da receita, não o tempo real gasto. Medir o tempo real do preparo fica como melhoria futura.  
* **Ligação do prompt/protótipo:** no Figma, a tela C6 não tem link vindo do C3 (que mostra o passo 2 de 6); ela é alcançada ao concluir o último passo. A implementação deve fazer essa ligação.  
* Revisar com quem entende de direito digital os Termos de uso e a Política de privacidade (RF24) antes de publicar nas lojas.  
* Acessibilidade: confirmar contraste do texto creme sobre o fundo Morango no splash e oferecer a versão sem animação (RF15).  
* Criar variante "desabilitado" nos componentes Card Ingrediente e Card de Passo.
* **Densidades:** conferir numa balança os valores de exemplo do conversor (farinha de trigo, açúcar refinado, manteiga, leite, óleo, fermento) antes de virarem regra (#45, #56).  
* **Textos do "Pão de leite macio":** revisar os passos 1 e 3 a 6. No protótipo só o texto do passo 2 veio do app; os outros cinco foram escritos à mão (#49).  
* Padronizar a escrita dos números do conversor ("≈ 0,4" e "≈ 1/16" não combinam) e rodar o protótipo, que foi conferido só pelos nomes e posições (#56).

## **Decisões pendentes (v1.5)**

Sem resposta, nenhuma delas foi escolhida aqui. Os requisitos acima dizem "a definir (#NN)" nesses pontos.

* **#45 (conversor):** como ligar o nome digitado numa receita à tabela de densidades (normalização, apelidos, busca por palavra)?  
* **#45:** de onde vêm as densidades (tabela de composição de alimentos, medição própria), com fonte e licença?  
* **#45:** o que mostrar para ingrediente sem densidade (nome livre)? E qual regra única para "≈ 0,4" e "≈ 1/16"?  
* **#46 (navbar):** a navbar aparece em Editar perfil, Alterar senha, Lixeira, Termos e Privacidade? E no Perfil de quem está sem conta?  
* **#47 (Calculadora):** qual lista a escolha de ingrediente usa (guia de trocas, receitas ou os dois), com busca?  
* **#47:** o último ingrediente e a última unidade são lembrados? Quais são o ingrediente e o valor iniciais?  
* **#48 (medidas caseiras):** o modo é lembrado (por receita, global ou só com a tela aberta)?  
* **#48:** o cálculo reverso em modo caseiro pede o valor em medida caseira ou em gramas?  
* **#48:** "Faltam ingredientes" e o checklist mostram o modo escolhido?  
* **#49 (modo de preparo):** confirmar que os textos dos passos não escalam com o "×2".  
* **#50 (vídeo):** e se o link não for do YouTube ("Abre no navegador")? As receitas do catálogo terão vídeo?  
* **#51 (preparo ativo):** o voltar do Android minimiza ou abre a confirmação?  
* **#51:** a tela fica ligada (RF14) com o preparo minimizado?  
* **#51:** se o app for fechado e reaberto, o preparo se perde ou volta (guardado só no aparelho)?  
* **#51:** o que acontece se a receita for editada ou for para a lixeira durante o preparo?  
* **#52 (mini card):** aparece também na Calculadora e no Perfil?  
* **#52:** o que mostra num passo sem timer?  
* **#52:** o que o toque faz em "Tempo!"? Volta ao preparo já no estado "Tempo!"?  
* **#53 (modal):** aparece ao abrir a Bancada de outra receita ou só em "Mão na massa" (o texto do protótipo e a legenda do G7 divergem)?  
* **#53:** a mesma receita em outra escala retoma direto ou pergunta?  
* **#54 (gaveta):** se o tempo acabar com a gaveta aberta, o "Tempo!" passa por cima dela?  
* **#54:** o selo "rodando" é anunciado a cada segundo para o leitor de tela (provavelmente não)?
