import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Recientes {
  private readonly idsSignal = signal<readonly string[]>([]);

  readonly ids = this.idsSignal.asReadonly();

  agregar(id: string): void {
    this.idsSignal.update((ids) => [id, ...ids.filter((actual) => actual !== id)].slice(0, 5));
  }
}
