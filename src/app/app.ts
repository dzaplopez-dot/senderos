import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Favoritos } from './servicios/favoritos';
import { Sesion } from './servicios/sesion';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly club = signal('Club de Montaña Cumbre');
  protected readonly anio = signal(2026);
  protected readonly favoritos = inject(Favoritos);
  protected readonly sesion = inject(Sesion);
}
