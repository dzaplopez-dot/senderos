import { TestBed } from '@angular/core/testing';
import { InsigniaDistancia } from './insignia-distancia';

describe('InsigniaDistancia', () => {
  it('clasifica la distancia', async () => {
    await TestBed.configureTestingModule({ imports: [InsigniaDistancia] }).compileComponents();
    const fixture = TestBed.createComponent(InsigniaDistancia);
    fixture.componentRef.setInput('km', 12);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Larga');
  });
});
