# Design

Fonte de verdade: arquivo do Figma do Miolo (https://www.figma.com/design/vwv2FDl3fY6Id0ajhJllvv).

Fontes: Caprasimo (títulos), Baloo 2 (corpo) e Super Water (só o nome "Miolo").

Logos: SVGs exportados dos componentes `Logo/Horizontal`, `Logo/Ícone` e `Logo/Vertical` do Figma ficam em `assets/brand/`; os componentes React Native, em `src/components/brand/` (gerados com `npm run logos`).

## Estrutura do arquivo no Figma

O arquivo tem uma página só ("Protótipo"). Ela se divide em seções por fluxo de telas, seguidas das seções de apoio (marca, componentes, ícones e padrões). Os nomes abaixo são os do Figma. Os requisitos que cada fluxo cobre estão no [PRD](../PRD.md).

### Fluxos

| Seção | Telas | Assunto |
| :-- | :-- | :-- |
| **A · Entrada** | A1 Splash (4 quadros), A5 Login, A6 Cadastro, A7 Recuperar senha | Abertura animada e acesso à conta |
| **B · Estante e Trocas** | B1 Estante (Catálogo), B2 Minhas Receitas, B3 Minhas Receitas vazio, B4 Guia de trocas, B1b e B1c (filtros Fit e Primeiros passos), B4b (filtro Proteínas) | Lista de receitas, filtros por categoria e guia de trocas |
| **C · Preparo da receita** | C1 Bancada, C2 Cálculo reverso, C3 Mão na massa, C4 Fim do tempo, C5 Sair do preparo (modal), C6 Receita pronta, C7 Faltam ingredientes (modal) | Da Bancada até a receita pronta |
| **D · Criar, editar e excluir receita** | D1 Nova receita, D2 Nova receita (mínimo), D3 Editar receita, D4 Mover para a lixeira (modal), D5 Escolher ingrediente (folha) | Formulário e exclusão |
| **E · Perfil, conta e lixeira** | E1 Perfil, E2 Editar perfil · foto, E3 Lixeira, E4 Excluir de vez (modal), E5 Lixeira vazia, F1 Alterar senha, F2 Perfil sem conta, F3 Excluir conta (modal), F4 Sair da conta (modal), F5 Levar receitas para a conta (modal), F6 Termos de uso, F7 Política de privacidade | Perfil, conta e lixeira. As telas "F" ficam dentro desta seção |
| **G · Medidas caseiras e calculadora** | G1 Bancada · medidas caseiras, G2 Calculadora (aba própria), G8 Bancada · com vídeo anexado, G9 Calculadora · escolher ingrediente, G10 Calculadora · valor inválido | RF25, RF26 e RF30 |
| **H · Preparo em andamento** | G3 Mão na massa · atalhos no topo, G4 Mão na massa · gaveta da calculadora, G5 Estante · preparo minimizado, G6 Guia de trocas · Tempo!, G7 Já tem um preparo em andamento (modal) | RF27 e RF28. As telas daqui mantêm a numeração G3 a G7 |

### Apoio

| Seção ou componente | O que tem |
| :-- | :-- |
| **Marca** | A prancha da marca |
| **Apresentação** | Três pranchas (Capa, Como funciona e O que tem dentro) e o quadro do celular |
| **Logo** | `Logo/Ícone`, `Logo/Ícone sem fundo`, `Logo/Horizontal`, `Logo/Vertical` e o `Mascote/Comemorando` |
| **Componentes Reutilizáveis** | Abas Catálogo e Minhas Receitas, Navbar, Card catálogo, Card Receitas, Ingredientes Checklist, Barra de busca, Modal de confirmação, Card de Passo e Card Ingrediente |
| **Ícones de Receitas (Catálogo)**, **(Novas)** | Os componentes `Receita/...`: o primeiro grupo é o catálogo original e o segundo traz as receitas novas |
| **Ícones de Trocas (Novas)** e, em Padrões de Design, **Ícones de Trocas** | Os componentes `Troca/...`: o grupo dos padrões é o original e o outro traz as trocas novas |
| **Padrões de Design** | A prancha "Paleta e tipografia" e os ícones de trocas |
| **`Estampa/…`** | Fundos em ladrilho, cinco cores: Morango, Verde claro, Marrom claro, Verde escuro e Marrom escuro |

## Convenções

- Os ícones de receita e de troca saem do Figma como SVG e entram no app por `npm run icones` (ver `README.md` e `docs/trocas.md`).
- O Figma manda no visual: quando o código e o protótipo divergem, vale o Figma.
- O protótipo ainda não foi rodado: foi conferido pelos nomes e pelas posições das telas (issue #56).
