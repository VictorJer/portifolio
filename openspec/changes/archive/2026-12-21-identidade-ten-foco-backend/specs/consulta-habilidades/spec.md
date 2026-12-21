# Spec Delta

## ADDED Requirements

### Requirement: Prioridade das habilidades backend
A seção de habilidades SHALL apresentar o grupo backend primeiro e com maior destaque visual que os grupos de frontend e ferramentas de apoio.

#### Scenario: Consulta das habilidades
- **WHEN** a pessoa acessa a seção de habilidades
- **THEN** encontra as habilidades backend antes das demais e identifica frontend e ferramentas como grupos complementares

#### Scenario: Consulta em tela estreita
- **WHEN** a pessoa percorre as habilidades em uma tela estreita
- **THEN** o grupo backend permanece antes dos demais na ordem de leitura

### Requirement: Stack backend demonstrada
O grupo backend SHALL identificar C#, ASP.NET Core, Entity Framework, SQL Server, RabbitMQ e MassTransit pelo nome e por uma descrição breve ligada ao uso dessas tecnologias nos projetos apresentados.

#### Scenario: Identificação da stack
- **WHEN** a pessoa examina o grupo backend
- **THEN** consegue reconhecer as tecnologias usadas para API, persistência de dados e mensageria sem depender dos ícones
