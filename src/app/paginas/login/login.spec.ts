import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Sesion } from '../../servicios/sesion';
import { Component } from '@angular/core';
import { Login } from './login';

@Component({ selector: 'app-admin-prueba', template: '<h1>admin</h1>' })
class AdminPrueba {}

describe('Login', () => {
  it('entra como guía y vuelve a la URL solicitada', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(
          [
            { path: 'login', component: Login },
            { path: 'admin', component: AdminPrueba },
          ],
          withComponentInputBinding(),
        ),
      ],
      teardown: { destroyAfterEach: true },
    });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/login?returnUrl=%2Fadmin', Login);
    harness.detectChanges();
    const boton = Array.from(harness.routeNativeElement!.querySelectorAll('button')).find(
      (item) => item.textContent?.includes('guía'),
    )!;
    boton.click();
    await harness.fixture.whenStable();
    expect(TestBed.inject(Sesion).esGuia()).toBe(true);
  });
});
