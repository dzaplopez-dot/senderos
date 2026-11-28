import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Config } from '../servicios/config';
import { Sesion } from '../servicios/sesion';
import { betaGuard } from './beta.guard';
import { sesionGuard } from './sesion.guard';

@Component({ selector: 'app-beta-prueba', template: '<h1>beta</h1>' })
class BetaPage {}

@Component({ selector: 'app-admin-prueba', template: '<h1>admin</h1>' })
class AdminPage {}

@Component({ selector: 'app-login-prueba', template: '<h1>login</h1>' })
class LoginPage {}

describe('guards', () => {
  it('canMatch oculta la ruta beta hasta activarla', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: 'mapa-3d', component: BetaPage, canMatch: [betaGuard] },
          { path: '**', component: LoginPage },
        ]),
      ],
      teardown: { destroyAfterEach: true },
    });
    const config = TestBed.inject(Config);
    const harness = await RouterTestingHarness.create();
    expect(await harness.navigateByUrl('/mapa-3d')).toBeInstanceOf(LoginPage);
    config.activarBeta();
    await harness.navigateByUrl('/otro');
    expect(await harness.navigateByUrl('/mapa-3d', BetaPage)).toBeInstanceOf(BetaPage);
  });

  it('sesionGuard redirige a login con returnUrl', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: 'admin', component: AdminPage, canActivate: [sesionGuard] },
          { path: 'login', component: LoginPage },
        ]),
      ],
      teardown: { destroyAfterEach: true },
    });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/admin');
    expect(TestBed.inject(Router).url).toContain('/login');
    TestBed.inject(Sesion).entrar();
    expect(await harness.navigateByUrl('/admin', AdminPage)).toBeInstanceOf(AdminPage);
    expect(TestBed.inject(Router).url).toBe('/admin');
  });
});
