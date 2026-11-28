import { TestBed } from '@angular/core/testing';
import { Mochila } from './mochila';

describe('Mochila', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('agregar sube la lista', () => {
    const mochila = TestBed.inject(Mochila);
    mochila.agregar('Agua');
    expect(mochila.lista().length).toBe(1);
    expect(mochila.faltan()).toBe(1);
  });

  it('marcar baja faltan sin mutar', () => {
    const mochila = TestBed.inject(Mochila);
    mochila.agregar('Linterna');
    mochila.marcar('Linterna');
    expect(mochila.faltan()).toBe(0);
    expect(mochila.lista()[0].listo).toBe(true);
  });
});
