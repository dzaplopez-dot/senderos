import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RefugiosService } from '../../servicios/refugios';

@Component({
  selector: 'app-refugios',
  imports: [RouterLink],
  template: `
    <h1>Refugios</h1>
    @if (refugios.cargando()) {
      <p>Cargando refugios…</p>
    } @else if (refugios.error()) {
      <p>No se pudo cargar la lista. Inténtalo de nuevo.</p>
      <button type="button" (click)="refugios.recargar()">Reintentar</button>
    } @else {
      <ul>
        @for (refugio of refugios.refugios(); track refugio.id) {
          <li>
            <a [routerLink]="['/refugios', refugio.id]">{{ refugio.nombre }}</a>
            · {{ refugio.capacidad }} plazas
          </li>
        } @empty {
          <li>No hay refugios publicados.</li>
        }
      </ul>
    }
  `,
})
export class Refugios {
  protected readonly refugios = inject(RefugiosService);
}
