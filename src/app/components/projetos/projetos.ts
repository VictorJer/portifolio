import { Component } from '@angular/core';

interface Projeto {
  titulo: string;
  descricao: string;
  urlImagem: string;
  textoAlternativo: string;
  tipoImagem: 'Ilustração original' | 'Captura de tela';
  urlRepositorio: string;
  tecnologias: string[];
}

@Component({
  imports: [],
  selector: 'app-projetos',
  templateUrl: './projetos.html',
})
export class Projetos {
  public projetos: Projeto[] = [
    {
      titulo: 'Gerador de Certificados Online',
      descricao:
        'API REST em .NET para autenticar usuários, cadastrar cursos e solicitar certificados em lote. A geração dos PDFs é processada de forma assíncrona com MassTransit e RabbitMQ, com download em ZIP e persistência em SQL Server via Entity Framework.',
      urlImagem: 'img/gerador-certificados.svg',
      textoAlternativo:
        'Ilustração de um certificado digital com selo, assinatura e área de identificação do participante.',
      tipoImagem: 'Ilustração original',
      urlRepositorio: 'https://github.com/Os-Gadeias/Gerador-de-Certificados-Online-API',
      tecnologias: [
        'C#',
        'ASP.NET Core',
        'Entity Framework',
        'MassTransit',
        'RabbitMQ',
        'SQL Server',
      ],
    },
    {
      titulo: 'Gadeias cursos',
      descricao:
        'Aplicação ASP.NET Core MVC para organizar cursos, alunos, tutores, turmas, categorias e matrículas, com autenticação ASP.NET Core Identity e persistência em SQL Server via Entity Framework.',
      urlImagem: 'img/curso.png',
      textoAlternativo:
        'Captura do painel de gestão do Gadeias Cursos, com cartões para alunos, tutores, cursos, turmas e categorias.',
      tipoImagem: 'Captura de tela',
      urlRepositorio: 'https://github.com/Os-Gadeias/Gadeia-s-Cursos',
      tecnologias: [
        'C#',
        'ASP.NET Core',
        'Entity Framework',
        'ASP.NET Core Identity',
        'SQL Server',
      ],
    },
    {
      titulo: 'e-Agenda API',
      descricao:
        'API REST em .NET para contatos, compromissos, categorias, despesas e tarefas. Aplica regras de negócio como unicidade de contatos e prevenção de conflitos de horário.',
      urlImagem: 'img/e-agenda-api.svg',
      textoAlternativo:
        'Ilustração de um calendário conectado a módulos de contatos, compromissos e tarefas, representando a API e suas regras de negócio.',
      tipoImagem: 'Ilustração original',
      urlRepositorio: 'https://github.com/VictorJer/e-agenda-api-2026',
      tecnologias: ['C#', 'ASP.NET Core', 'Entity Framework Core', 'SQL Server'],
    },
    {
      titulo: 'NoteKeeper',
      descricao:
        'API para organizar notas e categorias com cadastro e autenticação por JWT. As operações protegidas limitam o acesso às notas e categorias de cada usuário.',
      urlImagem: 'img/notekeeper.svg',
      textoAlternativo:
        'Ilustração de um caderno com notas categorizadas e escudo de autenticação, representando a organização privada de anotações.',
      tipoImagem: 'Ilustração original',
      urlRepositorio: 'https://github.com/VictorJer/notekeeper-2026',
      tecnologias: [
        'C#',
        'ASP.NET Core',
        'ASP.NET Core Identity',
        'JWT Bearer',
        'Entity Framework Core',
        'SQL Server',
      ],
    },
    {
      titulo: 'Score do Rebanho',
      descricao:
        'Aplicação MVC para cadastrar rebanhos de contas autenticadas, calcular scores e persistir cadastros e resultados. Relatórios administrativos preservam snapshots dos resultados.',
      urlImagem: 'img/score-rebanho.svg',
      textoAlternativo:
        'Ilustração de um bovino ao lado de um medidor de score e um banco de dados, representando o cálculo e a persistência dos resultados do rebanho.',
      tipoImagem: 'Ilustração original',
      urlRepositorio: 'https://github.com/VictorJer/pecuaristaScore',
      tecnologias: [
        'C#',
        '.NET 10',
        'ASP.NET Core MVC',
        'ASP.NET Core Identity',
        'Entity Framework Core',
        'SQLite',
      ],
    },
  ];
}
