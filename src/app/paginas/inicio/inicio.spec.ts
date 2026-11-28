import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Inicio } from './inicio';

describe('Inicio', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Inicio],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('muestra el título y el resumen del club', async () => {
    const fixture = TestBed.createComponent(Inicio);
    await fixture.whenStable();
    const html = fixture.nativeElement as HTMLElement;
    expect(html.querySelector('h1')?.textContent).toContain('Senderos');
    expect(html.querySelector('.resumen')?.textContent).toContain('5 senderos y 2 refugios');
  });

  it('actualiza la mochila al agregar objetos', async () => {
    const fixture = TestBed.createComponent(Inicio);
    await fixture.whenStable();
    const html = fixture.nativeElement as HTMLElement;
    const boton = Array.from(html.querySelectorAll('button')).find(
      (item) => item.textContent?.trim() === 'Agua',
    )!;
    boton.click();
    fixture.detectChanges();
    expect(html.textContent).toContain('Te faltan 1 objetos');
  });

  it('cuenta las reservas solicitadas', async () => {
    const fixture = TestBed.createComponent(Inicio);
    await fixture.whenStable();
    const html = fixture.nativeElement as HTMLElement;
    html.querySelector('app-tarjeta-refugio button')!.dispatchEvent(new MouseEvent('click'));
    fixture.detectChanges();
    expect(html.textContent).toContain('Reservas solicitadas: 1');
  });
});
