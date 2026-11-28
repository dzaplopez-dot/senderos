import { TestBed } from '@angular/core/testing';
import { Fotos } from './fotos';

describe('Fotos', () => {
  it('muestra tres marcadores con texto alternativo', async () => {
    await TestBed.configureTestingModule({ imports: [Fotos] }).compileComponents();
    const fixture = TestBed.createComponent(Fotos);
    fixture.componentRef.setInput('id', 'laguna-condor');
    await fixture.whenStable();
    const html = fixture.nativeElement as HTMLElement;
    expect(html.querySelectorAll('figure').length).toBe(3);
    expect(html.querySelector('.marcador')?.getAttribute('aria-label')).toContain('laguna-condor');
  });
});
