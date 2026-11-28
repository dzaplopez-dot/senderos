import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { ListaSenderos } from './lista-senderos';

describe('ListaSenderos', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: 'senderos', component: ListaSenderos }], withComponentInputBinding()),
      ],
      teardown: { destroyAfterEach: true },
    });
  });

  it('ordena por distancia desde la URL', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/senderos?orden=distancia', ListaSenderos);
    harness.detectChanges();
    const texto = harness.routeNativeElement?.textContent ?? '';
    expect(texto.indexOf('Cascada Escondida')).toBeLessThan(texto.indexOf('Valle del Helecho'));
  });

  it('filtra por dificultad desde la URL', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/senderos?dificultad=facil', ListaSenderos);
    harness.detectChanges();
    const texto = harness.routeNativeElement?.textContent ?? '';
    expect(texto).toContain('Cascada Escondida');
    expect(texto).not.toContain('Pico Altavista');
  });
});
