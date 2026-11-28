import { Injectable, computed, signal } from '@angular/core';

export interface Usuario {
  readonly nombre: string;
  readonly rol: 'guia' | 'socio';
}

@Injectable({ providedIn: 'root' })
export class Sesion {
  private readonly usuarioSignal = signal<Usuario | null>(null);

  readonly usuario = this.usuarioSignal.asReadonly();
  readonly autenticado = computed(() => this.usuarioSignal() !== null);
  readonly esGuia = computed(() => this.usuarioSignal()?.rol === 'guia');

  entrar(nombre = 'lucia@club', rol: Usuario['rol'] = 'guia'): void {
    this.usuarioSignal.set({ nombre, rol });
  }

  salir(): void {
    this.usuarioSignal.set(null);
  }
}
