# Spec Delta

## ADDED Requirements

### Requirement: Seleção de projetos públicos de Victor
A vitrine SHALL incluir e-Agenda API, NoteKeeper e Score do Rebanho como projetos públicos de Victor, além dos projetos já apresentados, para demonstrar responsabilidades distintas de backend.

#### Scenario: Consulta dos projetos selecionados
- **WHEN** a pessoa percorre a seção de projetos
- **THEN** encontra cartões identificáveis para e-Agenda API, NoteKeeper e Score do Rebanho, cada um com prévia, descrição, tecnologias e acesso ao repositório conforme os requisitos existentes da vitrine

#### Scenario: Repositórios correspondentes
- **WHEN** a pessoa abre o repositório de e-Agenda API, NoteKeeper ou Score do Rebanho
- **THEN** o link aponta, respectivamente, para `https://github.com/VictorJer/e-agenda-api-2026`, `https://github.com/VictorJer/notekeeper-2026` ou `https://github.com/VictorJer/pecuaristaScore`

#### Scenario: Responsabilidades de backend distintas
- **WHEN** a pessoa lê as descrições dos três projetos
- **THEN** identifica a API e as regras de negócio da e-Agenda, a autenticação e a organização de notas do NoteKeeper e o cálculo e a persistência de resultados do Score do Rebanho
