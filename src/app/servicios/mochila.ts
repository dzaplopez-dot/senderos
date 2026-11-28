import { Injectable, computed, signal } from '@angular/core';

interface ObjetoMochila {
  nombre: string;
  listo: boolean;
}

@Injectable({ providedIn: 'root' })
export class Mochila {
  private readonly objetos = signal<readonly ObjetoMochila[]>([]);

  readonly lista = this.objetos.asReadonly();
  readonly faltan = computed(() => this.objetos().filter((objeto) => !objeto.listo).length);

  agregar(nombre: string): void {
    this.objetos.update((objetos) => [...objetos, { nombre, listo: false }]);
  }

  marcar(nombre: string): void {
    this.objetos.update((objetos) =>
      objetos.map((objeto) => (objeto.nombre === nombre ? { ...objeto, listo: true } : objeto)),
    );
  }
}
