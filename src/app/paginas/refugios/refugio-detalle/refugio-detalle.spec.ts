import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { REFUGIOS } from '../../../datos/refugios';
import { RefugioDetalle } from './refugio-detalle';

describe('RefugioDetalle', () => {
  it('muestra el refugio resuelto y la pestaña hija', async () => {
    await TestBed.configureTestingModule({
      imports: [RefugioDetalle],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(RefugioDetalle);
    fixture.componentRef.setInput('refugio', REFUGIOS[0]);
    fixture.componentRef.setInput('id', 'refugio-laguna');
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).querySelector('h1')?.textContent).toContain(
      'Refugio La Laguna',
    );
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Servicios');
  });
});
