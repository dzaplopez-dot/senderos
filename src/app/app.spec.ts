import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('crea la app', () => {
    expect(TestBed.createComponent(App).componentInstance).toBeTruthy();
  });

  it('muestra el pie del club con signals', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const html = (fixture.nativeElement as HTMLElement).querySelector('footer')?.textContent ?? '';
    expect(html).toContain('Club de Montaña Cumbre');
    expect(html).toContain('2026');
  });

  it('muestra el menú con enlaces a las rutas principales', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const enlaces = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('nav a'),
    ).map((enlace) => enlace.textContent?.trim());
    expect(enlaces).toContain('Senderos');
    expect(enlaces).toContain('Guía');
  });
});
