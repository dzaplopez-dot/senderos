import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Refugio } from '../../../../modelos/refugio';

@Component({
  selector: 'app-servicios-refugio',
  template: `
    <h2>Servicios del refugio</h2>
    @if (refugio.tieneAgua) {
      <p>Con agua</p>
    } @else {
      <p>Sin agua</p>
    }
    <ul>
      @for (servicio of refugio.servicios; track servicio) {
        <li>{{ servicio }}</li>
      } @empty {
        <li>Sin servicios</li>
      }
    </ul>
  `,
})
export class ServiciosRefugio {
  private readonly ruta = inject(ActivatedRoute);
  protected readonly refugio = (this.ruta.parent?.snapshot.data['refugio'] ?? this.ruta.snapshot.data['refugio']) as Refugio;
}
