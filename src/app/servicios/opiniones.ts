import { Injectable } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { Opinion } from '../modelos/opinion';

@Injectable({ providedIn: 'root' })
export class OpinionesService {
  private readonly recurso = httpResource<Opinion[]>(() => '/datos/opiniones.json', {
    defaultValue: [],
  });

  readonly opiniones = this.recurso.value;
  readonly cargando = this.recurso.isLoading;
  readonly error = this.recurso.error;

  porSendero(id: string): Opinion[] {
    return this.recurso.value().filter((opinion) => opinion.senderoId === id);
  }

  recargar(): void {
    this.recurso.reload();
  }
}
