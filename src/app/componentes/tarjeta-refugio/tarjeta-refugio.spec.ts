import { TestBed } from '@angular/core/testing';
import { REFUGIOS } from '../../datos/refugios';
import { TarjetaRefugio } from './tarjeta-refugio';

describe('TarjetaRefugio', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [TarjetaRefugio] }).compileComponents();
  });

  it('muestra agua y servicios con @for', async () => {
    const fixture = TestBed.createComponent(TarjetaRefugio);
    fixture.componentRef.setInput('refugio', REFUGIOS[0]);
    await fixture.whenStable();
    const texto = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(texto).toContain('Con agua');
    expect(texto).toContain('camas');
    expect(texto).toContain('cocina');
  });

  it('muestra @empty cuando no hay servicios', async () => {
    const fixture = TestBed.createComponent(TarjetaRefugio);
    fixture.componentRef.setInput('refugio', { ...REFUGIOS[1], servicios: [] });
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Sin servicios');
  });
});
