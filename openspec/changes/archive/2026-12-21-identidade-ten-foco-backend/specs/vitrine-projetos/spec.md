# Spec Delta

## ADDED Requirements

### Requirement: Contribuição backend identificável
Cada projeto com trabalho backend SHALL descrever de forma breve a responsabilidade da aplicação no servidor e relacioná-la às tecnologias efetivamente usadas naquele projeto.

#### Scenario: Leitura de um projeto backend
- **WHEN** a pessoa examina um projeto que usa C# e ASP.NET Core
- **THEN** consegue identificar o que a aplicação faz no backend e quais tecnologias sustentam essa função

#### Scenario: Tecnologia específica do projeto
- **WHEN** um projeto apresenta autenticação, persistência ou mensageria
- **THEN** o texto destaca apenas as funções e tecnologias comprovadas para aquele projeto
