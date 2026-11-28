import { Component, inject, input } from '@angular/core';
import { OpinionesService } from '../../../servicios/opiniones';

@Component({
  selector: 'app-opiniones',
  template: `
    <h2>Opiniones</h2>
    @if (opiniones.cargando()) {
      <p>Cargando opiniones…</p>
    } @else if (opiniones.error()) {
      <p>No se pudieron cargar las opiniones.</p>
    } @else {
      <ul>
        @for (opinion of opiniones.porSendero(id()); track opinion.id) {
          <li>{{ opinion.autor }} · {{ estrellas(opinion.estrellas) }} · {{ opinion.texto }}</li>
        } @empty {
          <li>Sin opiniones todavía.</li>
        }
      </ul>
    }
  `,
})
export class Opiniones {
  readonly id = input<string>('');

  protected readonly opiniones = inject(OpinionesService);

  protected estrellas(cantidad: number): string {
    return '★'.repeat(cantidad);
  }
}
