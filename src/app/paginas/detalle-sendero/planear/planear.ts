import { Component, signal } from '@angular/core';
import { ConCambios } from '../../../guards/puede-salir.guard';

@Component({
  selector: 'app-planear',
  template: `
    <h2>Planear la salida</h2>
    <label for="notas">Notas de la ruta</label>
    <textarea
      id="notas"
      [value]="notas()"
      (input)="cambiar($event)"
      placeholder="Escribe aquí tu plan"
    ></textarea>
    @if (tieneCambios()) {
      <p>Tienes cambios sin entregar.</p>
    }
  `,
})
export class Planear implements ConCambios {
  protected readonly notas = signal('');

  tieneCambios(): boolean {
    return this.notas().trim().length > 0;
  }

  protected cambiar(evento: Event): void {
    this.notas.set((evento.target as HTMLTextAreaElement).value);
  }
}
