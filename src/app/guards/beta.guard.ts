import { inject } from '@angular/core';
import { CanMatchFn } from '@angular/router';
import { Config } from '../servicios/config';

export const betaGuard: CanMatchFn = () => inject(Config).beta();
