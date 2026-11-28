import { Component, input, output } from '@angular/core';
import { Refugio } from '../../modelos/refugio';

@Component({
  selector: 'app-tarjeta-refugio',
  template: `
    <article class="tarjeta">
      <h3>{{ refugio().nombre }}</h3>
      <p>Capacidad: {{ refugio().capacidad }} personas</p>
      @if (refugio().tieneAgua) {
        <p>Con agua</p>
      }
      <ul>
        @for (servicio of refugio().servicios; track servicio) {
          <li>{{ servicio }}</li>
        } @empty {
          <li>Sin servicios</li>
        }
      </ul>
      <button type="button" (click)="reservar.emit(refugio().id)">Reservar</button>
    </article>
  `,
  styles: `
    .tarjeta { border: 1px solid #cbd8c5; border-radius: 8px; padding: 1rem; background: white; }
    button { cursor: pointer; }
  `,
})
export class TarjetaRefugio {
  readonly refugio = input.required<Refugio>();
  readonly reservar = output<string>();
}
