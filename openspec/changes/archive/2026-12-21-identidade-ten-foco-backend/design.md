# Design

## Context

Ver `proposal.md` para a motivação e os deltas de `identidade-visual`, `apresentacao-profissional`, `consulta-habilidades` e `vitrine-projetos` para os resultados esperados. A aplicação Angular já concentra a linguagem visual em `src/styles.scss`, usa uma única seção de habilidades em `src/app/app.html` e apresenta projetos com prévia própria. O retrato disponível em `public/img/vitu.png` mostra Victor com os braços cruzados.

## Goals / Non-Goals

**Goals:**
- Tornar a primeira tela uma referência reconhecível à composição da capa original de *Ten* sem prejudicar o nome, a atuação profissional e as ações principais.
- Reaproveitar a estrutura Angular e os componentes atuais, com uma hierarquia de conteúdo orientada a backend.
- Manter a apresentação legível e navegável em telas estreitas, com teclado e com movimento reduzido.

**Non-Goals:**
- Transformar o portfólio em uma página oficial ou reprodução literal da capa e do logotipo do Pearl Jam.
- Criar conteúdo novo sobre tecnologias que os projetos não demonstram.
- Alterar serviços, API, dependências ou o fluxo de dados da aplicação.

## Decisions

### Composição da abertura

Usar camadas independentes: fundo em vinho e rosa que escurece para roxo, nome em letras brancas grandes, retrato central em alto contraste e formas gráficas originais que sugiram mãos erguidas. O texto principal e as ações ficam em primeiro plano, com posição e contraste controlados por breakpoint. Essa composição permite que a referência seja reconhecida sem incorporar a arte ou o lettering original do álbum. A alternativa de usar a própria capa como fundo reduziria a identidade profissional de Victor e dificultaria a leitura.

### Fonte da imagem central

Planejar a composição para aceitar o retrato atual como base, com o gesto das mãos representado em uma camada gráfica original. Se Victor fornecer uma foto com os braços erguidos, ela poderá substituir o retrato na mesma estrutura. Essa abordagem evita tornar a entrega dependente de uma nova sessão de fotos; exigir uma nova foto desde o início bloquearia a implementação.

### Paleta e componentes

Atualizar as variáveis visuais globais para preto, roxo profundo, vinho, rosa envelhecido e branco, usando o rosa mais forte na abertura e em acentos controlados. Aplicar textura discreta e reduzir gradientes luminosos, sombras difusas e arredondamento dos blocos. Usar os tokens existentes em vez de cores isoladas por componente. A alternativa de manter o roxo violeta atual como cor principal preservaria a consistência existente, mas deixaria a capa de *Ten* pouco reconhecível.

### Hierarquia do conteúdo

Manter o único destino `#habilidades` e reorganizar os grupos dentro dele: backend em primeiro lugar e com maior espaço; frontend e ferramentas abaixo. A lista backend deriva das tecnologias presentes nos projetos publicados, com descrições curtas do que fazem. Atualizar o texto da abertura para backend em destaque e full stack como informação complementar. Nos projetos, destacar a responsabilidade no servidor sem retirar a prévia visual exigida pela especificação atual. A alternativa de criar várias seções de habilidades repetiria a navegação e enfraqueceria a leitura contínua.

## Risks / Trade-offs

- [Tipografia e imagem se sobrepõem em telas estreitas] → Definir limites de tamanho e uma ordem vertical própria para o layout móvel; verificar sem rolagem horizontal.
- [Textura e cores saturadas reduzem o contraste] → Manter áreas de leitura com fundo estável e conferir texto, foco e botões sobre cada camada.
- [O retrato atual não mostra mãos erguidas] → Fazer o gesto aparecer nas formas gráficas originais; substituir a foto apenas se houver uma imagem adequada.
- [Ênfase backend pode sugerir experiência não demonstrada] → Redigir habilidades e projetos a partir das tecnologias e funções verificáveis no repositório.

## Migration Plan

Aplicar as mudanças de conteúdo e estilo nos componentes existentes, acrescentar a arte original necessária e verificar compilação, navegação por teclado e layouts largo/estreito. Como não há alteração de dados ou API, a reversão consiste em restaurar os arquivos visuais e de conteúdo da versão anterior.
