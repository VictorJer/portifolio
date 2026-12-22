# Design

## Context

Ver `proposal.md` para a motivação. A abertura usa um SVG `hero-gesture` com dois caminhos `gesture-hand` sobre o retrato em `sobre.html`, estilizados em `styles.scss`. A vitrine renderiza um array estático em `projetos.ts`; cada item já contém título, descrição, imagem, texto alternativo, tipo, URL e tecnologias. O template `projetos.html` já exibe esses campos, e a grade passa de duas colunas para uma em telas estreitas.

## Goals / Non-Goals

**Goals:**

- Remover a camada de mãos sem alterar a fotografia ou a estrutura do retrato.
- Acrescentar três cartões coerentes com o modelo existente, com conteúdo conferido nas fontes dos projetos.
- Manter a legibilidade das prévias e o comportamento responsivo da grade com cinco cartões.

**Non-Goals:**

- Integrar a API do GitHub em tempo de execução.
- Refazer o layout ou trocar o retrato.

## Decisions

### Remoção localizada das mãos

Excluir o SVG `hero-gesture` do template e as regras `.hero-gesture` e `.gesture-hand` do SCSS. Preservar o elemento de imagem, seu enquadramento e os demais elementos decorativos. A alternativa de apenas ocultar o SVG com CSS manteria marcação e estilos sem uso.

### Cartões como dados locais

Adicionar os três objetos ao array `projetos` existente. O template e a interface `Projeto` já atendem aos campos exigidos pelas specs, então não há necessidade de componente novo nem consulta remota. A alternativa de buscar metadados do GitHub acrescentaria dependência de rede e permitiria mudanças de texto fora da revisão do portfólio.

### Conteúdo verificado por repositório

- **e-Agenda API:** descrever a API para contatos, compromissos, categorias, despesas e tarefas, incluindo regras de negócio como conflito de horários. Tecnologias: C#, ASP.NET Core, Entity Framework Core e SQL Server, conforme o [README da e-Agenda](https://github.com/VictorJer/e-agenda-api-2026/blob/main/README.md).
- **NoteKeeper:** descrever a API de notas e categorias com autenticação de usuários. Tecnologias: C#, ASP.NET Core, ASP.NET Core Identity, JWT, Entity Framework Core e SQL Server, conforme o [README do NoteKeeper](https://github.com/VictorJer/notekeeper-2026/blob/main/README.md).
- **Score do Rebanho:** descrever o cálculo de score para rebanhos e a persistência dos cadastros e resultados. Tecnologias: C#, ASP.NET Core MVC, ASP.NET Core Identity, Entity Framework Core e SQLite, conforme o [README do Score do Rebanho](https://github.com/VictorJer/pecuaristaScore/blob/main/README.md).

Usar os links diretos `https://github.com/VictorJer/e-agenda-api-2026`, `https://github.com/VictorJer/notekeeper-2026` e `https://github.com/VictorJer/pecuaristaScore`. Evitar atribuir autenticação à e-Agenda: seu README informa que a primeira versão da API não a possui.

### Prévias locais

Criar três ilustrações SVG originais em `public/img/`, uma por projeto, no formato horizontal já usado pelo cartão. Definir `tipoImagem` como `Ilustração original` e escrever texto alternativo específico para cada prévia. Reutilizar uma imagem genérica ocultaria a identidade de cada trabalho; capturas de interface exigiriam validar estado e direitos das telas externas.

## Risks / Trade-offs

- **Informações dos repositórios mudarem após a publicação** → Conferir links, recursos e tecnologias nos READMEs durante a implementação e revisar os textos quando houver mudanças relevantes.
- **Cinco cartões aumentarem a extensão da página** → Manter a grade responsiva atual e verificar leitura, carregamento das imagens e ausência de rolagem horizontal em telas estreitas.
- **Ilustrações sugerirem uma interface não existente** → Usar diagramas conceituais claramente identificados como ilustrações, sem simular capturas de tela.

## Migration Plan

Publicar como atualização estática do portfólio. Para reverter, retirar os três itens e imagens novos e restaurar o SVG e os estilos das mãos da revisão anterior.
