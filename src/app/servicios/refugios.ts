import { Injectable } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { Refugio } from '../modelos/refugio';

@Injectable({ providedIn: 'root' })
export class RefugiosService {
  private readonly recurso = httpResource<Refugio[]>(() => '/datos/refugios.json', {
    defaultValue: [],
  });

  readonly refugios = this.recurso.value;
  readonly cargando = this.recurso.isLoading;
  readonly error = this.recurso.error;

  tieneDatos(): boolean {
    return this.recurso.hasValue();
  }

  porSendero(id: string): Refugio[] {
    return this.recurso.value().filter((refugio) => refugio.senderoId === id);
  }

  recargar(): void {
    this.recurso.reload();
  }
}
