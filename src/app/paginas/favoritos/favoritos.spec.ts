import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { MisFavoritos } from './favoritos';

describe('MisFavoritos', () => {
  it('enumera los senderos favoritos', async () => {
    await TestBed.configureTestingModule({
      imports: [MisFavoritos],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(MisFavoritos);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).querySelector('h1')?.textContent).toContain(
      'Mis favoritos',
    );
  });
});
