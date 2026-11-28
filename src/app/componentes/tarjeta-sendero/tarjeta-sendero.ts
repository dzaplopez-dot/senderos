import { Component, computed, inject, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Sendero } from '../../modelos/sendero';
import { Favoritos } from '../../servicios/favoritos';

@Component({
  selector: 'app-tarjeta-sendero',
  imports: [RouterLink],
  template: `
    <article class="tarjeta">
      <h3><a [routerLink]="['/senderos', sendero().id]">{{ sendero().nombre }}</a></h3>
      <p>{{ sendero().descripcion }}</p>
      <p>{{ sendero().region }} · {{ sendero().distanciaKm }} km · {{ etiqueta() }}</p>
      <button type="button" (click)="favorito.emit(sendero().id)">{{ textoFavorito() }}</button>
    </article>
  `,
  styles: `
    .tarjeta { border: 1px solid #cbd8c5; border-radius: 8px; padding: 1rem; background: white; }
    button { cursor: pointer; }
  `,
})
export class TarjetaSendero {
  readonly sendero = input.required<Sendero>();
  readonly favorito = output<string>();

  private readonly favoritos = inject(Favoritos);

  protected readonly etiqueta = computed(() => {
    const nombres: Record<Sendero['dificultad'], string> = {
      facil: 'Fácil',
      media: 'Media',
      dificil: 'Difícil',
    };
    return nombres[this.sendero().dificultad];
  });

  protected readonly textoFavorito = computed(() =>
    this.esFavorito() ? 'Quitar de favoritos' : 'Agregar a favoritos',
  );

  private readonly esFavorito = computed(() => this.favoritos.esFavorito(this.sendero().id));
}
