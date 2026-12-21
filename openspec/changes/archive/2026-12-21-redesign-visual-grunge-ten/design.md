# Design

## Context

A aplicação é uma página Angular com navegação por âncoras e componentes separados para apresentação, habilidades e projetos. `src/styles.scss` centraliza o Bootstrap e ainda contém estilos laranja, apesar de já usar roxo em alguns elementos. As habilidades ocupam duas seções com o mesmo `id="habilidades"`. A lista de projetos mostra imagens apenas por meio de um botão e modal; um dos projetos não tem `urlImagem`, e os dois registros apontam para o mesmo repositório. Consulte `proposal.md` para a motivação e as especificações desta mudança para os comportamentos exigidos.

## Goals / Non-Goals

**Goals:**

- Concentrar tokens de cor, tipografia, superfícies e espaçamento para que os componentes compartilhem a mesma direção visual.
- Garantir que a navegação por âncoras funcione com a barra fixa e que cada destino tenha um identificador único.
- Tornar as prévias dos projetos parte da lista, inclusive quando não houver captura de tela disponível.

**Non-Goals:**

- Alterar a arquitetura da aplicação, criar API ou adicionar armazenamento de dados.
- Reproduzir capa, logotipo, fotografia ou tipografia proprietária do álbum *Ten*.
- Adicionar novos projetos ou mudar a atuação profissional informada no conteúdo atual.

## Decisions

### 1. Tema centralizado nos estilos existentes

Definir as cores e fontes em `src/styles.scss` e reutilizá-las nos componentes. Manter o Bootstrap já instalado para a estrutura responsiva, usando classes próprias apenas onde a direção visual exigir. Remover estilos laranja obsoletos para evitar acentos conflitantes. A alternativa de acrescentar outra biblioteca visual foi descartada porque aumentaria a dependência sem resolver a inconsistência atual.

### 2. Grunge como composição original e discreta

Construir a atmosfera com tipografia de alto contraste, recortes, linhas e textura leve aplicada de modo que não prejudique o texto. A foto existente de Victor permanece como elemento pessoal da abertura. A alternativa de usar arte do álbum foi descartada por não ser necessária para comunicar a referência e por criar dependência de material de terceiros.

### 3. Hierarquia por seções e âncoras únicas

Manter o percurso apresentação → habilidades → projetos. Reunir as duas listas de habilidades sob uma única seção e um único `id="habilidades"`, preservando os itens atuais. Ajustar a distância de rolagem das âncoras para que a barra fixa não cubra os títulos. Usar a ação de projetos como link para `#projetos` e a de contato como `mailto:` para o endereço já exibido na apresentação. A alternativa de criar formulário de contato exigiria novos estados e tratamento de envio fora do escopo.

### 4. Projetos com prévia na própria lista

Trocar a apresentação predominantemente textual por blocos com prévia, título, descrição, tecnologias e link de repositório. Usar `public/img/curso.png` para o projeto que já a referencia. Para o projeto sem imagem, produzir uma prévia gráfica original identificada pelo título do projeto; não usar imagem genérica que possa sugerir uma captura real. A ampliação em modal é dispensável depois que a imagem estiver visível na lista e pode ser removida. Conferir a URL de cada repositório, pois os dois registros atuais repetem o mesmo endereço. A alternativa de manter a imagem apenas no modal foi descartada porque esconde o conteúdo visual principal.

### 5. Imagens e ícones resilientes

Manter nomes e descrições das habilidades como informação principal; ícones são auxiliares. Quando possível, substituir recursos externos de ícones por recursos locais ou alternativas simples para que a seção continue compreensível sem conexão com o serviço de ícones. Dar texto alternativo útil às prévias dos projetos e à foto. A alternativa de depender exclusivamente dos ícones externos deixa lacunas visuais se o serviço falhar.

## Risks / Trade-offs

- Prévia gráfica do projeto sem captura de tela pode comunicar menos detalhes reais do produto → identificá-la como ilustração e preservar a descrição e o link do projeto.
- Textura e tipografia expressiva podem reduzir a legibilidade em telas pequenas → limitar a textura a áreas decorativas e verificar contraste, foco e quebra de texto nos tamanhos de tela usados na revisão.
- A URL correta do segundo repositório não está identificada pelos dados atuais → confirmar o destino antes de publicar o link final; não manter um link sabidamente duplicado.

## Migration Plan

Alterar os componentes e estilos da página existente sem migração de dados. Validar a compilação e revisar navegação, links, legibilidade e layout em telas largas e estreitas. A reversão consiste em restaurar os arquivos de estilo, componentes e imagens alterados nesta mudança.
