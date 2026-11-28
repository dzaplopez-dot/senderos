import { Component, signal } from '@angular/core';
import {
  FormField,
  FormRoot,
  email,
  form,
  maxLength,
  minLength,
  required,
} from '@angular/forms/signals';
import { ConCambios } from '../../guards/puede-salir.guard';

@Component({
  selector: 'app-contacto',
  imports: [FormRoot, FormField],
  template: `
    <h1>Contacto del club</h1>
    <form [formRoot]="f" (submit)="enviar($event)">
      <div>
        <label for="nombre">Nombre</label>
        <input id="nombre" [formField]="f.nombre" (blur)="f.nombre().markAsTouched()" />
        @if (f.nombre().touched() && f.nombre().invalid()) {
          @for (error of f.nombre().errors(); track error.kind) {
            <small class="error">{{ error.message }}</small>
          }
        }
      </div>
      <div>
        <label for="correo">Correo</label>
        <input id="correo" type="email" [formField]="f.correo" (blur)="f.correo().markAsTouched()" />
        @if (f.correo().touched() && f.correo().invalid()) {
          @for (error of f.correo().errors(); track error.kind) {
            <small class="error">{{ error.message }}</small>
          }
        }
      </div>
      <div>
        <label for="mensaje">Mensaje</label>
        <textarea id="mensaje" [formField]="f.mensaje" (blur)="f.mensaje().markAsTouched()"></textarea>
        @if (f.mensaje().touched() && f.mensaje().invalid()) {
          @for (error of f.mensaje().errors(); track error.kind) {
            <small class="error">{{ error.message }}</small>
          }
        }
      </div>
      <button type="submit">Enviar</button>
    </form>
    @if (enviado()) {
      <p class="exito">Mensaje enviado. Te responderemos pronto.</p>
    }
  `,
  styles: `
    form { display: grid; gap: 1rem; max-width: 32rem; }
    label { display: block; font-weight: 600; }
    .error { color: #a4262c; display: block; }
    .exito { color: #1b6b3a; font-weight: 600; }
  `,
})
export class Contacto implements ConCambios {
  protected readonly modelo = signal({ nombre: '', correo: '', mensaje: '' });
  protected readonly enviado = signal(false);

  protected readonly f = form(this.modelo, (p) => {
    required(p.nombre, { message: 'Escribe tu nombre' });
    required(p.correo, { message: 'Escribe tu correo' });
    email(p.correo, { message: 'Escribe un correo válido' });
    minLength(p.mensaje, 20, { message: 'El mensaje necesita al menos 20 caracteres' });
    maxLength(p.mensaje, 500, { message: 'El mensaje no puede superar 500 caracteres' });
  });

  tieneCambios(): boolean {
    const valor = this.modelo();
    return valor.nombre !== '' || valor.correo !== '' || valor.mensaje !== '';
  }

  protected enviar(evento: Event): void {
    evento.preventDefault();
    if (this.f().valid()) {
      this.enviado.set(true);
    }
  }
}
