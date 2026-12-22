# Proposal

## Why

As mãos na composição do retrato prejudicam a apresentação desejada por Victor. A vitrine atual mostra apenas dois trabalhos e deixa de apresentar outros projetos públicos do seu GitHub que demonstram experiência em backend.

## What Changes

- Retirar os desenhos SVG de mãos erguidas sobrepostos ao retrato, mantendo a fotografia original e seu enquadramento.
- Ampliar a vitrine com três projetos públicos do perfil `VictorJer`: e-Agenda API, NoteKeeper e Score do Rebanho.
- Apresentar cada novo projeto com descrição factual do backend, tecnologias comprovadas no repositório, prévia visual com texto alternativo e link direto para o repositório correspondente.

## Capabilities

### New Capabilities

Nenhuma.

### Modified Capabilities

- `identidade-visual`: retirar a referência obrigatória às mãos erguidas da composição de abertura.
- `vitrine-projetos`: explicitar a seleção de projetos públicos de Victor que evidenciam diferentes responsabilidades de backend.

## Impact

- Apresentação em `src/app/components/sobre/sobre.html` e estilos dos desenhos em `src/styles.scss`.
- Dados e prévias dos cartões em `src/app/components/projetos/`, com novos recursos visuais em `public/img/`.
- Links para repositórios públicos do GitHub de Victor, sem integração dinâmica ou nova dependência de execução.
