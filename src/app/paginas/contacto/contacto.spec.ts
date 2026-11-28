import { TestBed } from '@angular/core/testing';
import { puedeSalirGuard } from '../../guards/puede-salir.guard';
import { Contacto } from './contacto';

describe('Contacto', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Contacto] }).compileComponents();
  });

  it('muestra errores después de tocar un campo inválido', async () => {
    const fixture = TestBed.createComponent(Contacto);
    fixture.detectChanges();
    const component = fixture.componentInstance as unknown as {
      f: { correo: () => { markAsTouched(): void } };
    };
    component.f.correo().markAsTouched();
    fixture.detectChanges();
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Escribe tu correo');
  });

  it('detecta cambios para el guard de salida', async () => {
    const fixture = TestBed.createComponent(Contacto);
    fixture.detectChanges();
    expect(fixture.componentInstance.tieneCambios()).toBe(false);
    const area = (fixture.nativeElement as HTMLElement).querySelector('textarea')!;
    area.value = 'Quiero unirme al club';
    area.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(fixture.componentInstance.tieneCambios()).toBe(true);
    const confirmar = vi.spyOn(window, 'confirm').mockReturnValue(false);
    const resultado = puedeSalirGuard(fixture.componentInstance, {} as never, {} as never, {} as never);
    expect(resultado).toBe(false);
    expect(confirmar).toHaveBeenCalled();
    confirmar.mockRestore();
  });
});
