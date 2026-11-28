import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Sendero } from '../../modelos/sendero';

@Component({
  selector: 'app-detalle-sendero',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <h1>{{ sendero().nombre }}</h1>
    <p>{{ sendero().descripcion }}</p>
    <nav class="pestanas">
      <a [routerLink]="['./resumen']" routerLinkActive="activo">Resumen</a>
      <a [routerLink]="['./opiniones']" routerLinkActive="activo">Opiniones</a>
      <a [routerLink]="['./planear']" routerLinkActive="activo">Planear</a>
      <a [routerLink]="['./fotos']" routerLinkActive="activo">Fotos</a>
    </nav>
    <p class="id">Sendero {{ id() }}</p>
    <router-outlet />
  `,
  styles: `
    .pestanas { display: flex; gap: 1rem; margin: 1rem 0; }
    .activo { font-weight: bold; text-decoration: underline; }
  `,
})
export class DetalleSendero {
  readonly sendero = input.required<Sendero>();
  readonly id = input<string>('');
}
