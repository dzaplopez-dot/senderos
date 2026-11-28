import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Catalogo } from '../../servicios/catalogo';

@Component({
  selector: 'app-region',
  imports: [RouterLink],
  template: `
    <h1>Senderos de {{ region() }}</h1>
    <ul>
      @for (sendero of senderos(); track sendero.id) {
        <li><a [routerLink]="['/senderos', sendero.id]">{{ sendero.nombre }}</a></li>
      } @empty {
        <li>No hay senderos en esta región.</li>
      }
    </ul>
  `,
})
export class Region {
  readonly region = input.required<string>();

  private readonly catalogo = inject(Catalogo);
  protected readonly senderos = computed(() => this.catalogo.porRegion(this.region()));
}
