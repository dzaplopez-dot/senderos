import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Catalogo } from '../../servicios/catalogo';
import { Sesion } from '../../servicios/sesion';

@Component({
  selector: 'app-admin',
  imports: [RouterLink],
  template: `
    <h1>Panel de guías</h1>
    @if (sesion.usuario(); as usuario) {
      <p>Sesión iniciada como {{ usuario.nombre }} ({{ usuario.rol }}).</p>
    }
    <h2>Senderos a revisar</h2>
    <ul>
      @for (sendero of catalogo.senderos(); track sendero.id) {
        <li><a [routerLink]="['/senderos', sendero.id]">{{ sendero.nombre }}</a></li>
      }
    </ul>
  `,
})
export class Admin {
  protected readonly sesion = inject(Sesion);
  protected readonly catalogo = inject(Catalogo);
}
