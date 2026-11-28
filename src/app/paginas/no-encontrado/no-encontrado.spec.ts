import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NoEncontrado } from './no-encontrado';

describe('NoEncontrado', () => {
  it('muestra la dirección intentada', async () => {
    await TestBed.configureTestingModule({
      imports: [NoEncontrado],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(NoEncontrado);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Página no encontrada');
  });
});
