import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TarjetaSendero } from '../../componentes/tarjeta-sendero/tarjeta-sendero';
import { Catalogo, Orden } from '../../servicios/catalogo';
import { Favoritos } from '../../servicios/favoritos';

@Component({
  selector: 'app-lista-senderos',
  imports: [RouterLink, TarjetaSendero],
  template: `
    <h1>Lista de senderos</h1>
    <nav class="orden">
      <a routerLink="." [queryParams]="{ orden: 'nombre' }" queryParamsHandling="merge">A–Z</a>
      <a routerLink="." [queryParams]="{ orden: 'distancia' }" queryParamsHandling="merge">
        Más cortos primero
      </a>
    </nav>
    <section class="tarjetas">
      @for (sendero of visibles(); track sendero.id) {
        <app-tarjeta-sendero [sendero]="sendero" (favorito)="favoritos.alternar($event)" />
      } @empty {
        <p>No hay senderos con esa dificultad.</p>
      }
    </section>
  `,
  styles: `
    .orden { display: flex; gap: 1rem; margin-bottom: 1rem; }
    .tarjetas { display: grid; grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr)); gap: 1rem; }
  `,
})
export class ListaSenderos {
  readonly dificultad = input<string | undefined>(undefined);
  readonly orden = input<Orden>('nombre');

  protected readonly catalogo = inject(Catalogo);
  protected readonly favoritos = inject(Favoritos);
  protected readonly visibles = computed(() =>
    this.catalogo.filtrar(this.dificultad(), this.orden()),
  );
}
