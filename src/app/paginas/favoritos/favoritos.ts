import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Catalogo } from '../../servicios/catalogo';
import { Favoritos } from '../../servicios/favoritos';

@Component({
  selector: 'app-mis-favoritos',
  imports: [RouterLink],
  template: `
    <h1>Mis favoritos</h1>
    <ul>
      @for (id of favoritos.ids(); track id) {
        <li>
          <a [routerLink]="['/senderos', id]">{{ catalogo.porId(id)?.nombre ?? id }}</a>
        </li>
      } @empty {
        <li>Aún no hay favoritos.</li>
      }
    </ul>
    <button type="button" (click)="favoritos.limpiar()">Vaciar</button>
  `,
})
export class MisFavoritos {
  protected readonly favoritos = inject(Favoritos);
  protected readonly catalogo = inject(Catalogo);
}
