import { TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { REFUGIOS } from '../../../../datos/refugios';
import { ServiciosRefugio } from './servicios';

describe('ServiciosRefugio', () => {
  it('muestra los servicios del refugio resuelto', async () => {
    await TestBed.configureTestingModule({
      imports: [ServiciosRefugio],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: { data: { refugio: REFUGIOS[0] } },
            parent: null,
          },
        },
      ],
    }).compileComponents();
    const fixture = TestBed.createComponent(ServiciosRefugio);
    await fixture.whenStable();
    const texto = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(texto).toContain('Con agua');
    expect(texto).toContain('cocina');
  });
});
