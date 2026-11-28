export type Servicio = 'camas' | 'cocina' | 'baños';

export interface Refugio {
  readonly id: string;
  readonly nombre: string;
  readonly capacidad: number;
  readonly senderoId: string;
  readonly tieneAgua: boolean;
  readonly servicios: Servicio[];
}
