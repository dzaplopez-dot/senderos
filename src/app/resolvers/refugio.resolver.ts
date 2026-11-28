import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { REFUGIOS } from '../datos/refugios';
import { Refugio } from '../modelos/refugio';

export const refugioResolver: ResolveFn<Refugio> = (route) => {
  const id = route.paramMap.get('id') ?? '';
  const refugio = REFUGIOS.find((item) => item.id === id);
  if (!refugio) {
    return new RedirectCommand(inject(Router).parseUrl('/no-encontrado'));
  }
  return refugio;
};
