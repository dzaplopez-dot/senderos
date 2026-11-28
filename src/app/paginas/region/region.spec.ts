import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Region } from './region';

describe('Region', () => {
  it('muestra los senderos de la región de la URL', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: 'region/:region', component: Region }], withComponentInputBinding()),
      ],
      teardown: { destroyAfterEach: true },
    });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/region/Norte', Region);
    harness.detectChanges();
    const texto = harness.routeNativeElement?.textContent ?? '';
    expect(texto).toContain('Cascada Escondida');
    expect(texto).not.toContain('Cañón del Viento');
  });
});
