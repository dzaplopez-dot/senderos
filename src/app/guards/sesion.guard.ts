import { inject } from '@angular/core';
import { CanActivateFn, RedirectCommand, Router } from '@angular/router';
import { Sesion } from '../servicios/sesion';

export const sesionGuard: CanActivateFn = (_route, state) => {
  const router = inject(Router);
  if (inject(Sesion).autenticado()) {
    return true;
  }
  return new RedirectCommand(
    router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } }),
  );
};
