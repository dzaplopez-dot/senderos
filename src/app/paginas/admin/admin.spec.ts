import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Sesion } from '../../servicios/sesion';
import { Admin } from './admin';

describe('Admin', () => {
  it('muestra el panel solo con sesión de guía', async () => {
    await TestBed.configureTestingModule({
      imports: [Admin],
      providers: [provideRouter([])],
    }).compileComponents();
    TestBed.inject(Sesion).entrar('lucia@club', 'guia');
    const fixture = TestBed.createComponent(Admin);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('lucia@club');
  });
});
