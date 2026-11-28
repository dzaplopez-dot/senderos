import { Component, inject, signal } from '@angular/core';
import { InsigniaDistancia } from '../../componentes/insignia-distancia/insignia-distancia';
import { TarjetaRefugio } from '../../componentes/tarjeta-refugio/tarjeta-refugio';
import { TarjetaSendero } from '../../componentes/tarjeta-sendero/tarjeta-sendero';
import { REFUGIOS } from '../../datos/refugios';
import { Catalogo } from '../../servicios/catalogo';
import { Favoritos } from '../../servicios/favoritos';
import { Mochila } from '../../servicios/mochila';

@Component({
  selector: 'app-inicio',
  imports: [InsigniaDistancia, TarjetaRefugio, TarjetaSendero],
  template: `
    <h1>Senderos</h1>
    <p class="resumen">El club de montaña Cumbre tiene {{ catalogo.cantidad() }} senderos y {{ refugios.length }} refugios.</p>

    <section>
      <h2>Senderos de la semana</h2>
      <div class="tarjetas">
        @for (sendero of catalogo.senderos(); track sendero.id) {
          <app-tarjeta-sendero [sendero]="sendero" (favorito)="alternar($event)" />
        }
      </div>
    </section>

    <section>
      <h2>Dónde dormir</h2>
      <div class="tarjetas">
        @for (refugio of refugios; track refugio.id) {
          <app-tarjeta-refugio [refugio]="refugio" (reservar)="reservar($event)" />
        }
      </div>
      <p>Reservas solicitadas: {{ reservas() }}</p>
    </section>

    <section>
      <h2>Tu mochila</h2>
      <p>Te faltan {{ mochila.faltan() }} objetos</p>
      <button type="button" (click)="mochila.agregar('Agua')">Agua</button>
      <button type="button" (click)="mochila.agregar('Linterna')">Linterna</button>
      <ul>
        @for (objeto of mochila.lista(); track objeto.nombre) {
          <li>{{ objeto.nombre }} · {{ objeto.listo ? 'listo' : 'pendiente' }}</li>
        }
      </ul>
      <app-insignia-distancia [km]="2.4" />
      <p>Favoritos: {{ favoritos.cantidad() }}</p>
    </section>
  `,
  styles: `
    .tarjetas { display: grid; grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr)); gap: 1rem; }
    button { cursor: pointer; margin: 0.25rem; }
  `,
})
export class Inicio {
  protected readonly catalogo = inject(Catalogo);
  protected readonly favoritos = inject(Favoritos);
  protected readonly mochila = inject(Mochila);
  protected readonly refugios = REFUGIOS;
  protected readonly reservas = signal(0);

  protected alternar(id: string): void {
    this.favoritos.alternar(id);
  }

  protected reservar(id: string): void {
    this.reservas.update((total) => total + 1);
  }
}
