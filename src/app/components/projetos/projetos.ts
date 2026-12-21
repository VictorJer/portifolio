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
        'A aplicação permite cadastrar cursos e gerar certificados online para os participantes.',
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
        'A aplicação permite cadastrar cursos, alunos, tutores, turmas e categorias de cursos.',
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