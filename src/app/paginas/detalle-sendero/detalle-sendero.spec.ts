import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SENDEROS } from '../../datos/senderos';
import { DetalleSendero } from './detalle-sendero';

describe('DetalleSendero', () => {
  it('muestra el sendero y las pestañas hijas', async () => {
    await TestBed.configureTestingModule({
      imports: [DetalleSendero],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(DetalleSendero);
    fixture.componentRef.setInput('sendero', SENDEROS[1]);
    fixture.componentRef.setInput('id', 'laguna-condor');
    await fixture.whenStable();
    const html = fixture.nativeElement as HTMLElement;
    expect(html.querySelector('h1')?.textContent).toContain('Laguna del Cóndor');
    expect(html.textContent).toContain('Opiniones');
    expect(html.querySelector('router-outlet')).toBeTruthy();
  });
});
