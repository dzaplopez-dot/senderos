import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-insignia-distancia',
  template: `<span class="insignia">{{ etiqueta() }} · {{ km() }} km</span>`,
  styles: `
    .insignia { display: inline-block; border-radius: 1rem; background: #dcecd8; padding: 0.15rem 0.6rem; }
  `,
})
export class InsigniaDistancia {
  readonly km = input.required<number>();

  protected readonly etiqueta = computed(() => {
    if (this.km() < 5) return 'Corta';
    if (this.km() < 10) return 'Media';
    return 'Larga';
  });
}
