import { Component, input } from '@angular/core';

interface Foto {
  readonly titulo: string;
}

@Component({
  selector: 'app-fotos',
  template: `
    <h2>Fotos del sendero</h2>
    <div class="galeria">
      @for (foto of fotos; track foto.titulo) {
        <figure>
          <div class="marcador" [attr.aria-label]="foto.titulo + ' de ' + id()"></div>
          <figcaption>{{ foto.titulo }}</figcaption>
        </figure>
      }
    </div>
  `,
  styles: `
    .galeria { display: flex; gap: 1rem; flex-wrap: wrap; }
    .marcador { width: 8rem; height: 6rem; background: #d7e4d2; border-radius: 6px; }
  `,
})
export class Fotos {
  readonly id = input<string>('');

  protected readonly fotos: readonly Foto[] = [
    { titulo: 'Vista 1' },
    { titulo: 'Vista 2' },
    { titulo: 'Vista 3' },
  ];
}
