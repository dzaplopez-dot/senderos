import { TestBed } from '@angular/core/testing';
import { GuiaSeguridad } from './guia-seguridad';

describe('GuiaSeguridad', () => {
  it('muestra tres consejos', async () => {
    await TestBed.configureTestingModule({ imports: [GuiaSeguridad] }).compileComponents();
    const fixture = TestBed.createComponent(GuiaSeguridad);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).querySelectorAll('li').length).toBe(3);
  });
});
