import { TestBed } from '@angular/core/testing';
import { Planear } from './planear';

describe('Planear', () => {
  it('detecta cambios sin entregar', async () => {
    await TestBed.configureTestingModule({ imports: [Planear] }).compileComponents();
    const fixture = TestBed.createComponent(Planear);
    fixture.detectChanges();
    expect(fixture.componentInstance.tieneCambios()).toBe(false);
    const area = (fixture.nativeElement as HTMLElement).querySelector('textarea')!;
    area.value = 'Salir sábado';
    area.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(fixture.componentInstance.tieneCambios()).toBe(true);
  });
});
