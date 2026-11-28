import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { REFUGIOS } from '../../../datos/refugios';
import { Resumen } from './resumen';

describe('Resumen', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [Resumen],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
  });

  it('muestra los refugios del sendero desde HTTP', async () => {
    const fixture = TestBed.createComponent(Resumen);
    fixture.componentRef.setInput('id', 'laguna-condor');
    fixture.detectChanges();
    TestBed.flushEffects();
    TestBed.inject(HttpTestingController).expectOne('/datos/refugios.json').flush(REFUGIOS);
    fixture.detectChanges();
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Refugio La Laguna');
    TestBed.inject(HttpTestingController).verify();
  });
});
