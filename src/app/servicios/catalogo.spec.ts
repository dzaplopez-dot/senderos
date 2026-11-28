import { TestBed } from '@angular/core/testing';
import { Catalogo } from './catalogo';

describe('Catalogo', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('filtra por dificultad y ordena por distancia sin mutar', () => {
    const catalogo = TestBed.inject(Catalogo);
    const cortos = catalogo.filtrar('facil', 'distancia');
    expect(cortos[0].nombre).toBe('Cascada Escondida');
    expect(catalogo.senderos()[0].nombre).toBe('Cascada Escondida');
  });

  it('busca por id y por región', () => {
    const catalogo = TestBed.inject(Catalogo);
    expect(catalogo.porId('laguna-condor')?.nombre).toBe('Laguna del Cóndor');
    expect(catalogo.porRegion('Norte').length).toBe(2);
  });
});
