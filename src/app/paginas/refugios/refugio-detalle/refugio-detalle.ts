import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Refugio } from '../../../modelos/refugio';

@Component({
  selector: 'app-refugio-detalle',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <h1>{{ refugio().nombre }}</h1>
    <p>{{ refugio().capacidad }} plazas · Sendero {{ refugio().senderoId }}</p>
    <nav class="pestanas">
      <a [routerLink]="['./servicios']" routerLinkActive="activo">Servicios</a>
    </nav>
    <router-outlet />
  `,
  styles: `
    .pestanas { display: flex; gap: 1rem; margin: 1rem 0; }
    .activo { font-weight: bold; }
  `,
})
export class RefugioDetalle {
  readonly refugio = input.required<Refugio>();
  readonly id = input<string>('');
}
