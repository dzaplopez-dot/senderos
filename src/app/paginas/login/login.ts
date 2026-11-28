import { Component, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Sesion } from '../../servicios/sesion';

@Component({
  selector: 'app-login',
  template: `
    <h1>Acceso al club</h1>
    <label for="usuario">Usuario</label>
    <input id="usuario" [value]="nombre()" (input)="cambiar($event)" />
    <button type="button" (click)="entrar('guia')">Entrar como guía</button>
    <button type="button" (click)="entrar('socio')">Entrar como socio</button>
  `,
})
export class Login {
  readonly returnUrl = input<string>('/admin');

  protected readonly nombre = signal('lucia@club');
  private readonly sesion = inject(Sesion);
  private readonly router = inject(Router);

  protected entrar(rol: 'guia' | 'socio'): void {
    this.sesion.entrar(this.nombre(), rol);
    void this.router.navigateByUrl(this.returnUrl());
  }

  protected cambiar(evento: Event): void {
    this.nombre.set((evento.target as HTMLInputElement).value);
  }
}
