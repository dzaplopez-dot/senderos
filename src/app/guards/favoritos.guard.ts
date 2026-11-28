import { inject } from '@angular/core';
import { CanActivateFn, RedirectCommand, Router } from '@angular/router';
import { Favoritos } from '../servicios/favoritos';

export const favoritosGuard: CanActivateFn = () => {
  const router = inject(Router);
  if (inject(Favoritos).cantidad() > 0) {
    return true;
  }
  return new RedirectCommand(router.parseUrl('/senderos'));
};
