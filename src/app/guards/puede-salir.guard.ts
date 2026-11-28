import { CanDeactivateFn } from '@angular/router';

export interface ConCambios {
  tieneCambios(): boolean;
}

export const puedeSalirGuard: CanDeactivateFn<ConCambios> = (component) =>
  !component.tieneCambios() || window.confirm('¿Te vas sin entregar? Perderás los cambios.');
