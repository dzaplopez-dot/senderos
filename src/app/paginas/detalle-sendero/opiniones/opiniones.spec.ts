import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Opiniones } from './opiniones';

describe('Opiniones', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [Opiniones],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
  });

  it('muestra las opiniones recibidas por HTTP', async () => {
    const fixture = TestBed.createComponent(Opiniones);
    fixture.componentRef.setInput('id', 'laguna-condor');
    fixture.detectChanges();
    TestBed.flushEffects();
    TestBed.inject(HttpTestingController).expectOne('/datos/opiniones.json').flush([
      {
        id: 'op-1',
        senderoId: 'laguna-condor',
        autor: 'Tomás',
        estrellas: 5,
        texto: 'La laguna vale cada paso.',
      },
    ]);
    fixture.detectChanges();
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Tomás');
    TestBed.inject(HttpTestingController).verify();
  });

  it('muestra el estado de error cuando el servidor responde 500', async () => {
    const fixture = TestBed.createComponent(Opiniones);
    fixture.componentRef.setInput('id', 'laguna-condor');
    fixture.detectChanges();
    TestBed.flushEffects();
    TestBed.inject(HttpTestingController)
      .expectOne('/datos/opiniones.json')
      .flush('falló', { status: 500, statusText: 'Server Error' });
    fixture.detectChanges();
    await fixture.whenStable();
    const texto = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(texto).toContain('No se pudieron cargar las opiniones.');
    expect(texto).not.toContain('Cargando opiniones');
    TestBed.inject(HttpTestingController).verify();
  });
});
