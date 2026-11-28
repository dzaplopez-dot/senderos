import { Injectable, computed, signal } from '@angular/core';
import { SENDEROS } from '../datos/senderos';
import { Sendero } from '../modelos/sendero';

export type Orden = 'nombre' | 'distancia';

@Injectable({ providedIn: 'root' })
export class Catalogo {
  private readonly items = signal<readonly Sendero[]>(SENDEROS);

  readonly senderos = this.items.asReadonly();
  readonly cantidad = computed(() => this.items().length);

  porId(id: string): Sendero | undefined {
    return this.items().find((sendero) => sendero.id === id);
  }

  porRegion(region: string): Sendero[] {
    return this.items().filter((sendero) => sendero.region === region);
  }

  filtrar(dificultad: string | undefined, orden: Orden): Sendero[] {
    const lista = this.items().filter(
      (sendero) => !dificultad || sendero.dificultad === dificultad,
    );
    if (orden === 'distancia') {
      return [...lista].sort((a, b) => a.distanciaKm - b.distanciaKm);
    }
    return [...lista].sort((a, b) => a.nombre.localeCompare(b.nombre));
  }
}
