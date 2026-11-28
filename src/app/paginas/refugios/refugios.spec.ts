import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Refugios } from './refugios';

describe('Refugios', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [Refugios],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
  });

  it('muestra los refugios del JSON', async () => {
    const fixture = TestBed.createComponent(Refugios);
    fixture.detectChanges();
    TestBed.flushEffects();
    TestBed.inject(HttpTestingController).expectOne('/datos/refugios.json').flush([
      {
        id: 'refugio-laguna',
        nombre: 'Refugio La Laguna',
        capacidad: 12,
        senderoId: 'laguna-condor',
        tieneAgua: true,
        servicios: ['camas'],
      },
    ]);
    fixture.detectChanges();
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Refugio La Laguna');
    TestBed.inject(HttpTestingController).verify();
  });
});
