import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-no-encontrado',
  imports: [RouterLink],
  template: `
    <h1>Página no encontrada</h1>
    <p>No existe la dirección {{ url }}.</p>
    <a routerLink="/">Volver al inicio</a>
  `,
})
export class NoEncontrado {
  protected readonly url = inject(Router).url;
}
