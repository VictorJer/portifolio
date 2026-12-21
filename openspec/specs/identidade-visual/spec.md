# identidade-visual Specification

## Purpose

Define a linguagem visual do portfólio para que a apresentação, as habilidades e os projetos formem uma experiência consistente, legível e utilizável em diferentes telas.

## Requirements

### Requirement: Identidade visual consistente
O portfólio SHALL usar preto e roxo como base, vinho e rosa em destaque na abertura e elementos gráficos originais de inspiração grunge nas seções principais.

#### Scenario: Percurso pelas seções
- **WHEN** a pessoa percorre apresentação, habilidades e projetos
- **THEN** encontra a mesma paleta, hierarquia tipográfica e linguagem gráfica nas três seções

### Requirement: Abertura reconhecível como referência a Ten
A primeira seção SHALL reinterpretar a composição da capa original de *Ten*, do Pearl Jam, com letras brancas de grande escala, fundo em vinho e rosa que escurece para roxo, figura central em alto contraste e gesto ou formas originais que remetam às mãos erguidas.

#### Scenario: Primeiro contato com o portfólio
- **WHEN** a pessoa visualiza a primeira seção em uma tela larga
- **THEN** reconhece a composição inspirada na capa sem que o nome e a atuação de Victor percam destaque

#### Scenario: Capa em tela estreita
- **WHEN** a pessoa visualiza a primeira seção em uma tela estreita
- **THEN** o nome, a atuação profissional e os elementos visuais essenciais da referência permanecem visíveis sem corte de conteúdo

### Requirement: Conteúdo legível
O portfólio SHALL manter texto e controles legíveis sobre os fundos e texturas usados, inclusive nos estados de foco e interação.

#### Scenario: Leitura sobre fundo decorado
- **WHEN** a pessoa lê texto ou identifica um controle sobre uma área com textura
- **THEN** o conteúdo permanece distinguível do fundo e o controle apresenta um estado de foco visível

### Requirement: Layout adaptável
O portfólio SHALL apresentar seu conteúdo e suas ações sem rolagem horizontal em telas pequenas.

#### Scenario: Visualização em tela estreita
- **WHEN** a página é aberta em uma tela de largura reduzida
- **THEN** texto, imagens, navegação e ações se reorganizam sem corte de conteúdo nem rolagem horizontal

### Requirement: Navegação entre seções
O portfólio SHALL oferecer links de navegação que levam à seção correspondente e permanecem utilizáveis com teclado.

#### Scenario: Acesso à seção de projetos
- **WHEN** a pessoa ativa o link de projetos no menu
- **THEN** a página leva à seção de projetos e seu conteúdo pode ser alcançado por teclado
