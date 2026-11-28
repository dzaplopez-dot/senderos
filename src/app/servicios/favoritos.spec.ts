import { TestBed } from '@angular/core/testing';
import { Favoritos } from './favoritos';

describe('Favoritos', () => {
  it('alterna ids y expone la cantidad', () => {
    TestBed.configureTestingModule({});
    const favoritos = TestBed.inject(Favoritos);
    favoritos.alternar('laguna-condor');
    expect(favoritos.esFavorito('laguna-condor')).toBe(true);
    expect(favoritos.cantidad()).toBe(1);
    favoritos.alternar('laguna-condor');
    expect(favoritos.cantidad()).toBe(0);
  });
});
