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
      sigla: 'GH',
      titulo: 'Git/Github',
      descricao: 'Controle de versão e colaboração em projetos de software.',
    },
    {
      sigla: 'VS',
      titulo: 'VsCode',
      descricao: 'Editor de texto para desenvolvimento de aplicações.',
    },
    {
      sigla: 'DK',
      titulo: 'Docker',
      descricao: 'Plataforma para desenvolvimento, entrega e operação de aplicações em contêineres.',
    },
    {
      sigla: 'AZ',
      titulo: 'Azure',
      descricao: 'Plataforma de computação em nuvem da Microsoft.',
    },
    {
      sigla: '.NET',
      titulo: '.NET',
      descricao: 'Plataforma de desenvolvimento de software da Microsoft.',
    },
  ];
}