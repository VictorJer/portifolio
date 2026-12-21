# Proposal

## Why

O portfólio já usa uma base escura com roxo e rosa, mas sua composição ainda não remete de forma reconhecível à capa original de *Ten*, do Pearl Jam. A apresentação e as habilidades também distribuem a atenção entre full stack, ferramentas e frontend, enquanto os projetos publicados mostram uma atuação forte em backend com .NET.

## What Changes

- Dar à primeira seção uma composição original inspirada na capa de *Ten*: fundo em vinho, rosa e roxo escuro, tipografia branca de grande escala, retrato em alto contraste e gesto ou formas que remetam às mãos erguidas.
- Aplicar essa linguagem visual às demais seções com textura sutil, contraste legível e formas menos arredondadas.
- Apresentar Victor prioritariamente como desenvolvedor backend, mantendo a atuação full stack como informação complementar.
- Colocar C#, ASP.NET Core, Entity Framework, SQL Server, RabbitMQ e MassTransit em primeiro plano na seção de habilidades; separar ferramentas de apoio e frontend em grupos secundários.
- Evidenciar nos projetos o trabalho de API, persistência, autenticação e mensageria quando essas informações já estiverem demonstradas pelo próprio projeto.

## Capabilities

### New Capabilities

- Nenhuma.

### Modified Capabilities

- `identidade-visual`: tornar reconhecível a referência à capa original de *Ten* e manter a linguagem consistente e legível nas demais seções.
- `apresentacao-profissional`: dar prioridade à atuação backend na primeira seção e definir a composição visual do retrato.
- `consulta-habilidades`: estabelecer hierarquia backend primeiro, com ferramentas e frontend em segundo plano.
- `vitrine-projetos`: destacar as responsabilidades e tecnologias backend comprovadas por cada projeto.

## Impact

Afeta a composição e os estilos em `src/styles.scss`, a apresentação em `src/app/components/sobre/`, a organização das habilidades em `src/app/app.html` e `src/app/components/habilidades/` e o conteúdo de `src/app/components/projetos/`. A arte da abertura pode exigir um novo retrato ou tratamento gráfico em `public/img/`. Não há mudança de API ou dependência prevista.
