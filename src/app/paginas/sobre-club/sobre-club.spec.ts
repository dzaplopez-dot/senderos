import { TestBed } from '@angular/core/testing';
import { SobreClub } from './sobre-club';

describe('SobreClub', () => {
  it('presenta el club', async () => {
    await TestBed.configureTestingModule({ imports: [SobreClub] }).compileComponents();
    const fixture = TestBed.createComponent(SobreClub);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Club de Montaña Cumbre');
  });
});
