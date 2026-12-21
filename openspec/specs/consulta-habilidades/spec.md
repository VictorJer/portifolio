# consulta-habilidades Specification

## Purpose

Organiza as habilidades técnicas de Victor em uma seção compacta e fácil de percorrer, com identificação clara de cada tecnologia e acesso direto pelo menu.

## Requirements

### Requirement: Seção única de habilidades
O portfólio SHALL apresentar as habilidades técnicas em uma seção com um único destino de navegação para o link “Habilidades”.

#### Scenario: Acesso pelo menu
- **WHEN** a pessoa ativa o link “Habilidades” no menu
- **THEN** chega ao início da seção que reúne as habilidades técnicas

### Requirement: Identificação de cada habilidade
Cada habilidade SHALL apresentar seu nome e uma descrição breve, independentemente do carregamento de ícones externos.

#### Scenario: Ícone indisponível
- **WHEN** um ícone de habilidade não carrega
- **THEN** o nome e a descrição da habilidade continuam legíveis

### Requirement: Consulta compacta
A seção SHALL organizar as habilidades em grupos visuais que possam ser percorridos em telas largas e estreitas sem ocultar itens.

#### Scenario: Consulta em tela estreita
- **WHEN** a pessoa abre a seção em uma tela de largura reduzida
- **THEN** todas as habilidades permanecem visíveis e seus textos podem ser lidos sem rolagem horizontal
