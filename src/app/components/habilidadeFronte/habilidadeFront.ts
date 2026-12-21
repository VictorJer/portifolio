import { Component } from '@angular/core';

interface HabilidadeFronte {
  sigla: string;
  titulo: string;
  descricao: string;
}

@Component({
  imports: [],
  selector: 'app-habilidadesFront',
  templateUrl: './habilidadeFront.html',
})
export class HabilidadesFronte {
  public readonly habilidades: HabilidadeFronte[] = [
    {
      sigla: 'HTML',
      titulo: 'HTML',
      descricao: 'Linguagem de marcação para criação de páginas web.',
    },
    {
      sigla: 'SCSS',
      titulo: 'SCSS',
      descricao: 'Linguagem de folha de estilo para criação de páginas web.',
    },
    {
      sigla: 'TS',
      titulo: 'TypeScript',
      descricao: 'Linguagem de programação para desenvolvimento de aplicações web.',
    },
    {
      sigla: 'NG',
      titulo: 'Angular',
      descricao: 'Framework para desenvolvimento de aplicações web.',
    },
    {
      sigla: 'RX',
      titulo: 'RxJS',
      descricao: 'Biblioteca para programação reativa.',
    },
    {
      sigla: 'CY',
      titulo: 'Cypress',
      descricao: 'Framework para testes de ponta a ponta.',
    },
  ];
}