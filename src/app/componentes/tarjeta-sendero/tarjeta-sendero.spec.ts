import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SENDEROS } from '../../datos/senderos';
import { TarjetaSendero } from './tarjeta-sendero';

describe('TarjetaSendero', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarjetaSendero],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('muestra el nombre y la dificultad del sendero', async () => {
    const fixture = TestBed.createComponent(TarjetaSendero);
    fixture.componentRef.setInput('sendero', SENDEROS[0]);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Cascada Escondida');
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Fácil');
  });

  it('emite el id al pulsar favorito', async () => {
    const fixture = TestBed.createComponent(TarjetaSendero);
    fixture.componentRef.setInput('sendero', SENDEROS[0]);
    await fixture.whenStable();
    let id = '';
    fixture.componentInstance.favorito.subscribe((valor) => (id = valor));
    (fixture.nativeElement as HTMLElement).querySelector('button')!.click();
    expect(id).toBe('cascada-escondida');
  });
});
