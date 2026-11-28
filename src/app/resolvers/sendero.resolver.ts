import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { Sendero } from '../modelos/sendero';
import { Catalogo } from '../servicios/catalogo';

export const senderoResolver: ResolveFn<Sendero> = (route) => {
  const id = route.paramMap.get('id') ?? '';
  const sendero = inject(Catalogo).porId(id);
  if (!sendero) {
    return new RedirectCommand(inject(Router).parseUrl('/no-encontrado'));
  }
  return sendero;
};
