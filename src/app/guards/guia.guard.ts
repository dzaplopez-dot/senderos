import { inject } from '@angular/core';
import { CanActivateFn, RedirectCommand, Router } from '@angular/router';
import { Sesion } from '../servicios/sesion';

export const guiaGuard: CanActivateFn = () => {
  const router = inject(Router);
  const sesion = inject(Sesion);
  if (sesion.esGuia()) {
    return true;
  }
  return new RedirectCommand(
    sesion.autenticado()
      ? router.parseUrl('/')
      : router.createUrlTree(['/login'], { queryParams: { returnUrl: '/admin' } }),
  );
};
