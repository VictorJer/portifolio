import { Component, signal } from '@angular/core';

interface ItemNavbar {
  titulo: string;
  url: string;
  icone: string;
}

@Component({
  imports: [],
  selector: 'app-navbar',
  templateUrl: './navbar.html',
})
export class Navbar {
  public readonly isMenuOpen = signal(false);

  public readonly itens: ItemNavbar[] = [
    { titulo: 'Sobre', url: '#sobre', icone: 'bi bi-person' },
    { titulo: 'Habilidades', url: '#habilidades', icone: 'bi bi-award' },
    { titulo: 'Projetos', url: '#projetos', icone: 'bi bi-card-list' },
  ];

  public toggleMenu(): void {
    this.isMenuOpen.update((isOpen) => !isOpen);
  }

  public closeMenu(): void {
    this.isMenuOpen.set(false);
  }
}