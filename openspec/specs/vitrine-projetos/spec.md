# vitrine-projetos Specification

## Purpose

Apresenta os projetos de Victor de forma visual e direta, permitindo reconhecer cada trabalho, entender seu contexto e acessar o repositório correspondente.

## Requirements

### Requirement: Prévia visual por projeto
Cada projeto listado SHALL apresentar uma prévia visual identificável na própria seção de projetos.

#### Scenario: Consulta da lista
- **WHEN** a pessoa percorre a seção de projetos
- **THEN** vê uma prévia visual associada a cada projeto sem precisar abrir um modal

### Requirement: Informações essenciais
Cada projeto listado SHALL exibir título, descrição breve e tecnologias utilizadas junto da sua prévia.

#### Scenario: Leitura de um projeto
- **WHEN** a pessoa examina um projeto da lista
- **THEN** consegue identificar seu título, propósito e tecnologias sem abrir outra página

### Requirement: Acesso ao repositório
Cada projeto listado SHALL oferecer um link identificado para seu repositório correspondente.

#### Scenario: Abertura do repositório
- **WHEN** a pessoa ativa o link de repositório de um projeto
- **THEN** o endereço aberto corresponde ao projeto selecionado

### Requirement: Alternativa textual para a prévia
Cada prévia visual SHALL fornecer uma alternativa textual que identifique o projeto ou descreva o conteúdo relevante da imagem.

#### Scenario: Consulta sem imagens
- **WHEN** a prévia não é exibida ou a pessoa usa uma tecnologia assistiva
- **THEN** o projeto continua identificável pela alternativa textual e pelas informações exibidas

### Requirement: Contribuição backend identificável
Cada projeto com trabalho backend SHALL descrever de forma breve a responsabilidade da aplicação no servidor e relacioná-la às tecnologias efetivamente usadas naquele projeto.

#### Scenario: Leitura de um projeto backend
- **WHEN** a pessoa examina um projeto que usa C# e ASP.NET Core
- **THEN** consegue identificar o que a aplicação faz no backend e quais tecnologias sustentam essa função

#### Scenario: Tecnologia específica do projeto
- **WHEN** um projeto apresenta autenticação, persistência ou mensageria
- **THEN** o texto destaca apenas as funções e tecnologias comprovadas para aquele projeto
