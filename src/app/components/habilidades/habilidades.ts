import { Component } from '@angular/core';

interface Habilidade {
  sigla: string;
  titulo: string;
  descricao: string;
}

@Component({
  imports: [],
  selector: 'app-habilidades',
  templateUrl: './habilidades.html',
})
export class Habilidades {
  public readonly habilidades: Habilidade[] = [
    {
      sigla: 'C#',
      titulo: 'C#',
      descricao: 'Linguagem usada para implementar regras de negócio e serviços nos projetos .NET.',
    },
    {
      sigla: 'API',
      titulo: 'ASP.NET Core',
      descricao: 'Base das APIs e aplicações web que atendem os projetos apresentados.',
    },
    {
      sigla: 'EF',
      titulo: 'Entity Framework',
      descricao: 'Mapeamento objeto-relacional usado para trabalhar com os dados da aplicação.',
    },
    {
      sigla: 'SQL',
      titulo: 'SQL Server',
      descricao: 'Banco relacional usado para armazenar os dados dos projetos .NET.',
    },
    {
      sigla: 'RMQ',
      titulo: 'RabbitMQ',
      descricao: 'Broker de mensagens usado no fluxo de geração de certificados.',
    },
    {
      sigla: 'MT',
      titulo: 'MassTransit',
      descricao: 'Abstração de mensageria usada com RabbitMQ no projeto de certificados.',
    },
  ];
}
