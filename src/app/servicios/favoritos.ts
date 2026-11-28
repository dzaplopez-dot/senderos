import { Injectable, computed, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Favoritos {
  private readonly idsSignal = signal<readonly string[]>([]);

  readonly ids = this.idsSignal.asReadonly();
  readonly cantidad = computed(() => this.idsSignal().length);

  esFavorito(id: string): boolean {
    return this.idsSignal().includes(id);
  }

  alternar(id: string): void {
    this.idsSignal.update((ids) =>
      ids.includes(id) ? ids.filter((actual) => actual !== id) : [...ids, id],
    );
  }

  limpiar(): void {
    this.idsSignal.set([]);
  }
}
