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
  ];
}
