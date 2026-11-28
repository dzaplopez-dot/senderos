import { Component, inject, input } from '@angular/core';
import { Catalogo } from '../../../servicios/catalogo';
import { RefugiosService } from '../../../servicios/refugios';

@Component({
  selector: 'app-resumen',
  template: `
    <h2>Resumen del sendero</h2>
    @if (catalogo.porId(id()); as sendero) {
      <p>{{ sendero.descripcion }} · {{ sendero.distanciaKm }} km</p>
    }
    <h3>Refugios cercanos</h3>
    @if (refugios.cargando()) {
      <p>Cargando refugios…</p>
    } @else if (refugios.error()) {
      <p>No se pudieron cargar los refugios.</p>
      <button type="button" (click)="refugios.recargar()">Reintentar</button>
    } @else {
      <ul>
        @for (refugio of refugios.porSendero(id()); track refugio.id) {
          <li>{{ refugio.nombre }}</li>
        } @empty {
          <li>No hay refugios en esta ruta.</li>
        }
      </ul>
    }
  `,
})
export class Resumen {
  readonly id = input<string>('');

  protected readonly catalogo = inject(Catalogo);
  protected readonly refugios = inject(RefugiosService);
}
