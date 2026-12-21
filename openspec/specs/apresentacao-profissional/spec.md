# apresentacao-profissional Specification

## Purpose

Permite que visitantes identifiquem rapidamente Victor Jeremias, compreendam sua atuação profissional e encontrem caminhos diretos para seus projetos e contato.

## Requirements

### Requirement: Apresentação imediata
A primeira seção SHALL exibir o nome de Victor Jeremias, sua atuação principal como desenvolvedor backend, sua experiência full stack como informação complementar e uma apresentação breve sem exigir interação prévia.

#### Scenario: Primeiro acesso
- **WHEN** a pessoa abre o portfólio
- **THEN** encontra o nome, a atuação backend em destaque, a informação full stack em segundo plano e a apresentação breve na primeira seção

### Requirement: Retrato identificado
A primeira seção SHALL exibir uma foto de Victor com uma descrição textual que o identifique.

#### Scenario: Foto indisponível para leitura visual
- **WHEN** a pessoa usa uma tecnologia assistiva para acessar a foto
- **THEN** recebe uma descrição que identifica Victor Jeremias

### Requirement: Ações principais
A primeira seção SHALL oferecer ações identificáveis para consultar projetos e iniciar contato por e-mail.

#### Scenario: Acesso aos projetos
- **WHEN** a pessoa ativa a ação de ver projetos
- **THEN** a página leva à seção de projetos

#### Scenario: Início do contato
- **WHEN** a pessoa ativa a ação de contato
- **THEN** seu aplicativo de e-mail é aberto com o endereço de contato de Victor como destinatário
