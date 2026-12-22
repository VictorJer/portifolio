# Tasks

## 1. Retrato da abertura

- [x] 1.1 Remover o SVG `hero-gesture` de `src/app/components/sobre/sobre.html` e os estilos `.hero-gesture` e `.gesture-hand` de `src/styles.scss`; verificar em tela larga e estreita que o retrato mantém o enquadramento, o texto permanece legível e não há mãos sobrepostas.

## 2. Vitrine de projetos

- [x] 2.1 Criar três ilustrações SVG locais e distintas em `public/img/` para e-Agenda API, NoteKeeper e Score do Rebanho; verificar que os arquivos abrem, têm proporção adequada para a prévia e não simulam capturas de tela.
- [x] 2.2 Acrescentar os três objetos ao array em `src/app/components/projetos/projetos.ts`, com descrições e tecnologias conferidas nos READMEs citados em `design.md`; verificar que os cinco cartões exibem títulos, descrições, tecnologias, ilustrações e textos alternativos específicos.
- [x] 2.3 Associar cada cartão novo ao seu repositório público correto e conferir os links `e-agenda-api-2026`, `notekeeper-2026` e `pecuaristaScore` ao ativar as ações dos cartões.

## 3. Verificação integrada

- [x] 3.1 Executar `npm run build` e corrigir falhas relacionadas à mudança; verificar a abertura e a grade de cinco projetos em telas largas e estreitas, incluindo ausência de rolagem horizontal e legibilidade dos cartões.
