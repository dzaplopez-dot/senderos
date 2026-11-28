import { TestBed } from '@angular/core/testing';
import { Mapa3d } from './mapa3d';

describe('Mapa3d', () => {
  it('presenta la función beta', async () => {
    await TestBed.configureTestingModule({ imports: [Mapa3d] }).compileComponents();
    const fixture = TestBed.createComponent(Mapa3d);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('beta');
  });
});
